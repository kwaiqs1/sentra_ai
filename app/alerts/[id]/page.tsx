"use client"

import * as React from "react"
import { useParams, useRouter } from "next/navigation"
import { ChevronLeft, Camera, Clock, MapPin, Activity, Timer, Check, X, AlertTriangle } from "lucide-react"
import { motion } from "framer-motion"
import { AppHeader } from "@/components/features/AppHeader"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { useAppStore } from "@/lib/store"

export default function AlertDetailScreen() {
  const { id } = useParams()
  const router = useRouter()
  const { alerts, updateAlertStatus, markAsRead } = useAppStore()
  
  const alert = alerts.find(a => a.id === id)

  React.useEffect(() => {
    if (typeof id === 'string') {
      markAsRead(id)
    }
  }, [id, markAsRead])

  if (!alert) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <p>Alert not found</p>
        <Button onClick={() => router.back()} className="mt-4">Go back</Button>
      </div>
    )
  }

  const badgeColor = {
    RED: 'bg-danger/20 text-danger border-danger/30',
    ORANGE: 'bg-warning/20 text-[#F97316] border-[#F97316]/30',
    YELLOW: 'bg-warning/20 text-warning border-warning/30',
    GREEN: 'bg-success/20 text-success border-success/30',
    GRAY: 'bg-muted text-muted-foreground border-border'
  }[alert.risk]

  const handleAction = (status: 'False' | 'Resolved', goBack: boolean = true) => {
    updateAlertStatus(alert.id, status)
    if (goBack) router.back()
  }

  const timeFormatted = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit' }).format(new Date(alert.timestamp))

  return (
    <div className="flex flex-col w-full h-full bg-background animate-in slide-in-from-right-4 duration-300">
      <AppHeader
        leftElement={
          <button onClick={() => router.back()} className="flex items-center text-primary group font-medium px-2 py-1 -ml-2 rounded-lg hover:bg-muted transition-colors">
            <ChevronLeft className="w-6 h-6 mr-1" />
            <span className="text-sm">Back</span>
          </button>
        }
        title="Alert details"
        className="border-none"
      />
      
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 pb-32 z-0">
        
        {/* Risk Badge (large) */}
        <div className="flex justify-center my-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`flex items-center justify-center w-36 h-36 rounded-full border-4 shadow-xl shadow-${alert.risk.toLowerCase()}/20 ${badgeColor}`}
          >
            <span className="text-2xl font-black tracking-widest">{alert.risk}</span>
          </motion.div>
        </div>

        {/* Camera Preview */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <Card className="overflow-hidden border-border/50">
            <div className="aspect-video bg-muted relative flex items-center justify-center group">
              <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:bg-black/20" />
              <Camera className="w-10 h-10 text-muted-foreground/50 z-10" />
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-2 z-10">
                <div className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                <span className="text-white text-xs font-bold font-mono">REC</span>
              </div>
            </div>
            <div className="p-3 bg-card border-t border-border flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">Camera 3 — {alert.zone}</span>
              <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">RTSP://LIVE</span>
            </div>
          </Card>
        </motion.div>

        {/* Info Cards (2x2 grid) */}
        <motion.div className="grid grid-cols-2 gap-3" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          <Card className="p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Time</span>
            </div>
            <span className="text-lg font-bold text-foreground">{timeFormatted}</span>
          </Card>
          <Card className="p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Zone</span>
            </div>
            <span className="text-lg font-bold text-foreground truncate">{alert.zone}</span>
          </Card>
          <Card className="p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Confidence</span>
            </div>
            <span className="text-lg font-bold text-foreground">{alert.confidence}%</span>
          </Card>
          <Card className="p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Timer className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Time in zone</span>
            </div>
            <span className="text-lg font-bold text-foreground">3:42</span>
          </Card>
        </motion.div>

        {/* Timeline */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
          <h3 className="text-sm font-bold tracking-wide text-foreground mb-4">EVENT TIMELINE</h3>
          <Card className="p-5">
            <div className="relative border-l-2 border-border ml-3 space-y-6">
              
              <div className="relative pl-6">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-success border-[3px] border-card shadow-sm" />
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-muted-foreground">14:30</span>
                </div>
                <p className="text-sm font-medium text-foreground">A man entered the zone</p>
              </div>

              <div className="relative pl-6">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-warning border-[3px] border-card shadow-sm" />
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-muted-foreground">14:32</span>
                </div>
                <p className="text-sm font-medium text-foreground">Exceeded the time spent (&gt;2 minutes)</p>
              </div>

              <div className="relative pl-6">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#F97316] border-[3px] border-card shadow-sm" />
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-muted-foreground">14:33</span>
                </div>
                <p className="text-sm font-medium text-foreground">Suspicious behavior pattern detected</p>
              </div>

              <div className="relative pl-6">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-danger border-[3px] border-card animate-pulse shadow-sm shadow-danger/50" />
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-danger">14:33</span>
                </div>
                <p className="text-sm font-bold text-danger">Alert sent</p>
              </div>

            </div>
          </Card>
        </motion.div>

      </div>

      {/* Action Buttons (sticky at bottom) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-background/90 backdrop-blur-xl border-t border-border p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">
        <div className="max-w-md mx-auto grid grid-cols-3 gap-3">
          <Button variant="outline" className="flex flex-col h-14 bg-card" onClick={() => handleAction('False')}>
            <X className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">False</span>
          </Button>
          <Button variant="success" className="flex flex-col h-14 shadow-success/30 shadow-lg" onClick={() => handleAction('Resolved')}>
            <Check className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Solved</span>
          </Button>
          <Button variant="danger" className="flex flex-col h-14 shadow-danger/30 shadow-lg" onClick={() => {
            window.alert('Escalated to security manager!');
            handleAction('Resolved'); // Mark as resolved locally after escalation
          }}>
            <AlertTriangle className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Escalate</span>
          </Button>
        </div>
      </div>

    </div>
  )
}
