"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type MotionListItemProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
};

export default function MotionListItem({
  children,
  className,
  delay = 0,
  hover = false,
}: MotionListItemProps) {
  return (
    <motion.li
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      whileHover={hover ? { y: -4 } : undefined}
    >
      {children}
    </motion.li>
  );
}
