# 国际化 (i18n) 支持

本项目已添加完整的国际化支持，使用 i18next、react-i18next 和 i18next-browser-languagedetector，支持中文和英文两种语言。

## 功能特性

- ✅ 使用 i18next、react-i18next、i18next-browser-languagedetector
- ✅ 按功能模块组织翻译文件
- ✅ 用户通过首页进行语言切换
- ✅ 支持中文 (zh) 和英文 (en) 两种语言
- ✅ 自动语言检测和本地存储
- ✅ 语言切换组件
- ✅ 完整的翻译文件
- ✅ 类型安全的翻译键

## 使用方法

### 1. 语言切换

在页面右上角有一个语言切换按钮（地球图标），点击可以选择中文或英文。语言偏好会自动保存到本地存储。

### 2. 访问不同语言版本

- 中文版：默认语言
- 英文版：通过语言切换按钮切换

### 3. 添加新的翻译

#### 在翻译文件中添加新的键值对

**中文翻译文件** (`src/i18n/locales/zh/[module].json`):
```json
{
  "newKey": "新的翻译内容"
}
```

**英文翻译文件** (`src/i18n/locales/en/[module].json`):
```json
{
  "newKey": "New translation content"
}
```

#### 在组件中使用翻译

```tsx
import { useTranslation } from 'react-i18next';

export function MyComponent() {
  const { t } = useTranslation('moduleName');
  
  return (
    <div>
      <h1>{t('newKey')}</h1>
    </div>
  );
}
```

### 4. 添加新的语言

1. 在 `src/i18n/index.ts` 中的 `resources` 对象中添加新语言
2. 创建对应的翻译文件 `src/i18n/locales/[locale]/[module].json`
3. 在语言切换组件中添加新语言选项

## 文件结构

```
src/
├── i18n/
│   ├── index.ts                    # i18next配置文件
│   └── locales/
│       ├── zh/                     # 中文翻译文件
│       │   ├── common.json         # 通用翻译
│       │   ├── landing.json        # 首页翻译
│       │   ├── chat.json           # 聊天翻译
│       │   └── settings.json       # 设置翻译
│       └── en/                     # 英文翻译文件
│           ├── common.json
│           ├── landing.json
│           ├── chat.json
│           └── settings.json
├── app/
│   ├── page.tsx                    # 主页（包含语言切换）
│   ├── chat/
│   │   └── components/             # 聊天组件
│   └── landing/
│       └── components/             # 首页组件
└── components/
    └── deer-flow/
        └── language-toggle.tsx     # 语言切换组件
```

## 翻译模块

### 1. common (通用)
- 按钮文本：开始使用、了解更多、关闭、编辑、复制等
- 状态文本：加载中、错误、成功等
- 语言相关：语言、中文、English等

### 2. landing (首页)
- 页面标题和描述
- 功能特性介绍
- 按钮和链接文本

### 3. chat (聊天)
- 欢迎信息
- 加载提示
- 报告操作：展示报告、关闭报告、下载报告等
- 用户提示文本

### 4. settings (设置)
- 设置页面相关文本
- MCP相关说明

## 技术栈

- **i18next**: 核心国际化库
- **react-i18next**: React集成
- **i18next-browser-languagedetector**: 浏览器语言检测
- **Next.js 15**: 支持App Router
- **TypeScript**: 类型安全的翻译键

## 配置说明

### i18next配置 (`src/i18n/index.ts`)

```typescript
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'zh',
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
    
    defaultNS: 'common',
    ns: ['common', 'landing', 'chat', 'settings'],
  });
```

### 语言切换组件

```tsx
import { useTranslation } from 'react-i18next';

export function LanguageToggle() {
  const { t, i18n } = useTranslation('common');

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Globe className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleLanguageChange('zh')}>
          {t('chinese')}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLanguageChange('en')}>
          {t('english')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## 注意事项

1. 所有硬编码的文本都应该使用翻译键
2. 翻译键应该使用有意义的命名空间结构
3. 新增翻译时请同时更新中文和英文文件
4. 使用 `useTranslation()` hook 来获取翻译函数
5. 语言偏好会自动保存到localStorage
6. 支持浏览器语言自动检测

## 扩展支持

如需添加更多语言，只需：
1. 在 `resources` 对象中添加新语言
2. 创建对应的翻译文件
3. 在语言切换组件中添加选项 