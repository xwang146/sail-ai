// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

import { cn } from "~/lib/utils";

import { Welcome } from "./welcome";

export function ConversationStarter({
  className,
  onSend,
}: {
  className?: string;
  onSend?: (message: string) => void;
}) {
  const { t } = useTranslation('chat');

  const questions = [
    t('countries.malaysia'),
    t('countries.thailand'),
    t('countries.indonesia'),
    t('countries.vietnam'),
    t('countries.europe'),
    t('countries.usa'),
    t('countries.singapore'),
    t('countries.japan'),
    t('countries.philippines')
  ];

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center">
        <Welcome className="pointer-events-auto mb-15 w-[75%] -translate-y-24" />
      </div>
      <ul className="flex flex-wrap mt-[-48px] ml-24">
        {questions.map((question, index) => (
          <motion.li
            key={question}
            className="flex w-1/3 shrink-0 p-2 active:scale-105"
            style={{ transition: "all 0.2s ease-out" }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.2,
              delay: index * 0.1 + 0.5,
              ease: "easeOut",
            }}
          >
            <div
              className="bg-card text-muted-foreground cursor-pointer rounded-2xl border px-4 py-4 opacity-75 transition-all duration-300 hover:opacity-100 hover:shadow-md"
              onClick={() => {
                onSend?.(question);
              }}
            >
              {question}
            </div>
          </motion.li>
        ))}
      </ul>
      <div className="text-muted-foreground text-center text-sm mt-4">
        {t('selectCountry')}
      </div>
    </div>
  );
}
