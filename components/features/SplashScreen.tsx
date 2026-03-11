"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

export function SplashScreen() {
  const [show, setShow] = React.useState(true)

  React.useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-primary to-primary-dark"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-4">
              <span className="text-3xl font-extrabold text-primary">S</span>
            </div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">SENTRA.AI</h1>
            <p className="text-white/80 font-medium mt-2 text-sm">Retail Security OS</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
