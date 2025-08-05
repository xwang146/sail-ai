// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

import { cn } from "~/lib/utils";

export function Welcome({ className }: { className?: string }) {
  const { t } = useTranslation('chat');

  return (
    <div className="-mt-24">
    <motion.div
      className={cn("flex flex-col max-w-3xl mx-auto", className)}
      style={{ transition: "all 0.2s ease-out" }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <h3 className="mb-2 text-center text-3xl font-medium">
        {t('welcome')}
      </h3>
      <div className="text-muted-foreground px-4 text-center text-lg">
        {t('welcomeDescription')}
      </div>
    </motion.div>
    </div>
  );
}
