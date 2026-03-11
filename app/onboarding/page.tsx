"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { useAppStore } from "@/lib/store"
import { ShieldAlert } from "lucide-react"

export default function OnboardingScreen() {
  const router = useRouter()
  const hasCompletedOnboarding = useAppStore(state => state.hasCompletedOnboarding)
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
    if (hasCompletedOnboarding) {
      router.replace("/")
    }
  }, [hasCompletedOnboarding, router])

  if (!isMounted || hasCompletedOnboarding) return null

  return (
    <div className="flex flex-col w-full min-h-screen bg-gradient-to-b from-background via-background to-muted/30 pb-safe">
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-sm mx-auto w-full">
        
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="w-24 h-24 bg-primary text-white rounded-[28px] flex items-center justify-center shadow-[0_8px_30px_rgba(37,99,235,0.3)] mb-8 transform -rotate-3">
              <ShieldAlert className="w-12 h-12" />
            </div>

            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight text-foreground leading-tight"
            >
              SENTRA<span className="text-primary">.AI</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-sm font-bold tracking-widest text-muted-foreground uppercase mt-2 mb-6"
            >
              Retail Security OS
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-[15px] leading-relaxed text-muted-foreground text-opacity-90 max-w-[280px]"
            >
              Connect your store cameras and let AI detect suspicious activity in real time. Experience enterprise-grade monitoring on your mobile device.
            </motion.p>
          </motion.div>
        </AnimatePresence>

      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
        className="px-6 pb-12 pt-4 w-full max-w-sm mx-auto"
      >
        <Button 
          size="lg" 
          className="w-full text-base font-bold shadow-lg shadow-primary/20 h-14"
          onClick={() => router.push("/registration")}
        >
          Continue
        </Button>
      </motion.div>
    </div>
  )
}
