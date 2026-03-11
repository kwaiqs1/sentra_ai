"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function BottomSheet({ isOpen, onClose, title, children }: BottomSheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 z-50 flex flex-col rounded-t-[24px] bg-background shadow-lg max-w-md mx-auto max-h-[85vh]"
          >
            <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
              <div className="flex-1" />
              <div className="w-12 h-1.5 rounded-full bg-muted-foreground/30 mx-auto" />
              <div className="flex-1 flex justify-end">
                <button
                  onClick={onClose}
                  className="rounded-full p-2 hover:bg-muted transition-colors"
                >
                  <X className="h-5 w-5 text-muted-foreground" />
                  <span className="sr-only">Close</span>
                </button>
              </div>
            </div>
            {title && (
              <div className="px-5 pt-4 pb-2 shrink-0">
                <h2 className="text-xl font-semibold text-foreground">{title}</h2>
              </div>
            )}
            <div className="flex-1 overflow-y-auto p-5 pt-2 pb-safe">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
