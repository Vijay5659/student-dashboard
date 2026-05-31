"use client";

import { motion } from "framer-motion";

type CourseCardProps = {
  title: string;
  progress: number;
  icon: string;
};

export default function CourseCard({
  title,
  progress,
  icon,
}: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
    >
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <p className="text-zinc-400 mb-3">
        Progress: {progress}%
      </p>

      <div className="w-full bg-zinc-800 rounded-full h-4 mb-4">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-zinc-400">
        Icon: {icon}
      </p>
    </motion.div>
  );
}