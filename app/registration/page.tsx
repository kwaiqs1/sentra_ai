"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ChevronLeft, Store, Phone, Video, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useAppStore } from "@/lib/store"

export default function RegistrationScreen() {
  const router = useRouter()
  const { completeOnboarding, hasCompletedOnboarding } = useAppStore()
  const [isMounted, setIsMounted] = React.useState(false)

  const [storeName, setStoreName] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [rtspUrl, setRtspUrl] = React.useState("rtsp://camera-ip/live")
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
    if (hasCompletedOnboarding) {
      router.replace("/")
    }
  }, [hasCompletedOnboarding, router])

  if (!isMounted || hasCompletedOnboarding) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!storeName || !rtspUrl) return
    
    setIsSubmitting(true)
    // Simulate short network delay for SaaS feel
    setTimeout(() => {
      completeOnboarding(rtspUrl, storeName)
      router.replace("/")
    }, 800)
  }

  return (
    <div className="flex flex-col w-full h-full min-h-screen bg-background text-foreground pb-safe">
      
      <div className="flex items-center px-4 h-16 shrink-0 pt-2">
        <button 
          onClick={() => router.back()} 
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors -ml-2 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-2 pb-12 max-w-sm mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">Workspace Setup</h1>
          <p className="text-sm text-muted-foreground font-medium pr-4">Configure your store demo environment and connect the camera stream.</p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit} 
          className="flex flex-col flex-1 space-y-6"
        >
          
          <div className="space-y-4 flex-1">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wide ml-1">Store Name *</label>
              <div className="relative">
                <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/60" />
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Shop on Abaya"
                  className="w-full h-14 pl-12 pr-4 bg-card border border-border rounded-[16px] text-[15px] font-medium placeholder:text-muted-foreground/50 outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wide ml-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/60" />
                <input 
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full h-14 pl-12 pr-4 bg-card border border-border rounded-[16px] text-[15px] font-medium placeholder:text-muted-foreground/50 outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wide ml-1 flex items-center justify-between">
                <span>RTSP Camera URL *</span>
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px]">DEMO</span>
              </label>
              <div className="relative">
                <Video className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground/60" />
                <textarea 
                  required
                  rows={3}
                  className="w-full py-3.5 pl-12 pr-4 bg-card border border-border rounded-[16px] text-[15px] font-mono leading-relaxed placeholder:text-muted-foreground/50 outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm resize-none h-24"
                  value={rtspUrl}
                  onChange={(e) => setRtspUrl(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground/80 font-medium ml-1">This URL will be used to simulate AI video analysis.</p>
            </div>
          </div>

          <div className="pt-6 shrink-0 mt-auto">
            <Button 
              type="submit" 
              size="lg" 
              disabled={isSubmitting || !storeName || !rtspUrl}
              className="w-full h-14 text-base font-bold shadow-lg shadow-primary/20 relative overflow-hidden group"
            >
              <span className={`flex flex-row items-center gap-2 transition-opacity duration-300 ${isSubmitting ? "opacity-0" : "opacity-100"}`}>
                Enter Dashboard <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              {isSubmitting && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                </div>
              )}
            </Button>
          </div>

        </motion.form>

      </div>
    </div>
  )
}
