# Locale 同步机制

本项目实现了前端i18n和后端state的locale同步机制，确保用户的语言偏好能够正确传递到后端AI系统。

## 工作原理

### 1. 前端Locale检测和存储

- **i18next-browser-languagedetector**: 自动检测用户浏览器语言
- **localStorage缓存**: 用户的语言偏好会保存到localStorage
- **语言切换**: 用户可以通过UI切换语言，实时更新

### 2. 前端到后端的Locale传递

#### API层面 (`web/src/core/api/chat.ts`)
```typescript
// 获取当前i18n的locale
const currentLocale = i18n.language || 'zh';
const locale = currentLocale === 'zh' ? 'zh-CN' : 'en-US';

// 在API请求中包含locale信息
const stream = fetchStream(resolveServiceURL("chat/stream"), {
  body: JSON.stringify({
    messages: [{ role: "user", content: userMessage }],
    locale: locale,  // 传递locale到后端
    ...params,
  }),
});
```

#### 后端处理 (`src/graph/nodes.py`)
```python
def coordinator_node(state: State, config: RunnableConfig):
    # 优先级：1. 前端locale, 2. Tool call locale, 3. 默认locale
    locale = state.get("locale", "zh-CN")
    
    # 只有在没有前端locale时才使用tool call的locale
    if locale == "zh-CN" or locale == "en-US":
        locale = tool_call.get("args", {}).get("locale")
```

### 3. 后端State初始化

#### State定义 (`src/graph/types.py`)
```python
class State(MessagesState):
    locale: str = "zh-CN"  # 默认locale
```

#### 优先级机制
1. **前端传递的locale**: 用户通过UI选择的语言
2. **Tool call的locale**: AI检测到的用户语言
3. **默认locale**: zh-CN (中文)

## 支持的Locale

### 前端i18n Locale
- `zh`: 中文
- `en`: 英文

### 后端State Locale
- `zh-CN`: 中文
- `en-US`: 英文

### 映射关系
```typescript
const locale = currentLocale === 'zh' ? 'zh-CN' : 'en-US';
```

## 使用场景

### 1. 用户首次访问
- 浏览器语言检测 → 自动设置i18n locale
- API请求时传递locale到后端
- 后端使用该locale进行AI对话

### 2. 用户手动切换语言
- 点击语言切换按钮 → 更新i18n locale
- 保存到localStorage
- 下次API请求时使用新的locale

### 3. AI对话过程中的语言一致性
- 前端locale变化不会影响正在进行的对话
- 新的对话会使用最新的locale设置
- 确保AI回复的语言与用户选择的语言一致

## 技术实现

### 前端Hook (`web/src/hooks/use-locale-sync.ts`)
```typescript
export function useLocaleSync() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const handleLanguageChange = (lng: string) => {
      console.log('Language changed to:', lng);
    };

    i18n.on('languageChanged', handleLanguageChange);
    return () => i18n.off('languageChanged', handleLanguageChange);
  }, [i18n]);
}
```

### 后端Tool (`src/graph/nodes.py`)
```python
@tool
def handoff_to_planner(
    research_topic: Annotated[str, "The topic of the research task to be handed off."],
    locale: Annotated[str, "The user's detected language locale (e.g., en-US, zh-CN)."],
):
    """Handoff to planner agent to do plan."""
    return
```

## 优势

1. **用户体验**: 用户的语言偏好得到尊重
2. **一致性**: 前端UI和后端AI使用相同的语言
3. **灵活性**: 支持实时语言切换
4. **持久化**: 语言偏好自动保存
5. **兼容性**: 支持浏览器语言检测和手动切换

## 注意事项

1. **正在进行的对话**: 语言切换不会影响正在进行的对话
2. **新对话**: 只有新的对话才会使用更新后的locale
3. **默认行为**: 如果没有检测到语言偏好，默认使用中文
4. **错误处理**: 如果locale传递失败，后端会使用默认locale 