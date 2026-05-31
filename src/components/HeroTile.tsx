"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
    >
      <h1 className="text-5xl font-bold">
        Welcome back, Vijay 👋
      </h1>

      <p className="text-zinc-400 mt-3 text-xl">
        You're on a 12 day learning streak 🔥
      </p>
    </motion.div>
  );
}