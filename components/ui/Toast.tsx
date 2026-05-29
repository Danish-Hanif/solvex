"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function Toast({ message, open, onClose }: { message: string; open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.18 }}
          className="fixed right-6 bottom-6 z-50 w-auto max-w-xs rounded-lg bg-zinc-950/95 px-4 py-3 text-white shadow-lg"
        >
          <div className="flex items-start gap-3">
            <div className="flex-1 text-sm leading-tight">{message}</div>
            <button onClick={onClose} aria-label="Close toast" className="-mr-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
