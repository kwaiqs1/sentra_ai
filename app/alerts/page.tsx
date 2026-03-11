"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Filter, Plus } from "lucide-react"
import { AppHeader } from "@/components/features/AppHeader"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { useAppStore, Alert, RiskLevel } from "@/lib/store"

export default function AlertsScreen() {
  const { alerts, setAlerts, addAlert, updateAlertStatus } = useAppStore()
  const [activeFilter, setActiveFilter] = React.useState<RiskLevel | 'ALL'>('ALL')
  const [loading, setLoading] = React.useState(alerts.length === 0)

  React.useEffect(() => {
    if (alerts.length === 0) {
      fetch('/api/alerts')
        .then(res => res.json())
        .then(data => {
          setAlerts(data.alerts)
          setLoading(false)
        })
    } else {
      setLoading(false)
    }
  }, [alerts, setAlerts])

  const filteredAlerts = alerts.filter(a => activeFilter === 'ALL' || a.risk === activeFilter)

  const counts = {
    all: alerts.length,
    red: alerts.filter(a => a.risk === 'RED').length,
    orange: alerts.filter(a => a.risk === 'ORANGE').length,
    yellow: alerts.filter(a => a.risk === 'YELLOW').length,
  }

  const handleSimulateAlert = () => {
    const risks: RiskLevel[] = ['RED', 'ORANGE', 'YELLOW']
    const zones = ['Electronics', 'Pharmacy', 'Entrance', 'Warehouse']
    const newAlert: Alert = {
      id: `sim_${Date.now()}`,
      risk: risks[Math.floor(Math.random() * risks.length)],
      confidence: Math.floor(Math.random() * 20) + 80, // 80-99
      title: "Suspicious behavior detected",
      zone: zones[Math.floor(Math.random() * zones.length)],
      timestamp: new Date().toISOString(),
      isRead: false,
      status: 'New'
    }
    addAlert(newAlert)
  }

  const handleSwipe = (id: string, dir: 'left' | 'right') => {
    // left: Reject (False), right: Solved (Resolved)
    if (dir === 'left') {
      updateAlertStatus(id, 'False')
    } else {
      updateAlertStatus(id, 'Resolved')
    }
  }

  return (
    <div className="flex flex-col w-full h-full animate-in fade-in duration-500">
      <AppHeader
        title="Alerts"
        rightElement={
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <Filter className="w-5 h-5 text-foreground" />
          </button>
        }
      />
      
      <div className="flex-1 flex flex-col pt-4 pb-32 overflow-hidden z-10 w-full max-w-md mx-auto">
        
        {/* Filter Tabs */}
        <div className="px-5 py-2 mb-2 flex gap-3 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap snap-x snap-mandatory shrink-0">
          <FilterTab 
            label={`All (${counts.all})`} 
            active={activeFilter === 'ALL'} 
            onClick={() => setActiveFilter('ALL')} 
          />
          <FilterTab 
            label={`Yellow (${counts.yellow})`} 
            active={activeFilter === 'YELLOW'} 
            onClick={() => setActiveFilter('YELLOW')}
            dotColor="bg-[#F59E0B]"
          />
          <FilterTab 
            label={`Orange (${counts.orange})`} 
            active={activeFilter === 'ORANGE'} 
            onClick={() => setActiveFilter('ORANGE')}
            dotColor="bg-[#F97316]"
          />
          <FilterTab 
            label={`Red (${counts.red})`} 
            active={activeFilter === 'RED'} 
            onClick={() => setActiveFilter('RED')}
            dotColor="bg-[#EF4444]"
          />
        </div>

        {/* Alerts List */}
        <div className="flex-1 overflow-y-auto px-5 space-y-4 pb-8 relative z-0">
          <AnimatePresence mode="popLayout">
            {filteredAlerts.length === 0 && !loading && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center p-12 text-center space-y-4 mt-8"
              >
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
                  <span className="text-3xl">✅</span>
                </div>
                <div className="space-y-1.5">
                  <p className="font-bold text-foreground text-lg tracking-tight">No alerts</p>
                  <p className="text-sm font-medium text-muted-foreground/80 max-w-[200px]">Everything is quiet in the selected category.</p>
                </div>
              </motion.div>
            )}

            {filteredAlerts.map((alert) => (
              <AlertCardItem 
                key={alert.id} 
                alert={alert} 
                onSwipe={(dir) => handleSwipe(alert.id, dir)} 
              />
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* FAB */}
      <button 
        onClick={handleSimulateAlert}
        className="fixed bottom-24 right-5 w-[56px] h-[56px] bg-primary text-white rounded-full shadow-[0_8px_30px_rgba(37,99,235,0.4)] flex items-center justify-center hover:scale-[1.05] active:scale-95 transition-all z-40 border border-primary-dark"
      >
        <Plus className="w-6 h-6 stroke-[2.5]" />
      </button>

    </div>
  )
}

function FilterTab({ label, active, onClick, dotColor }: { label: string, active: boolean, onClick: () => void, dotColor?: string }) {
  return (
    <button
      onClick={onClick}
      className={`snap-start px-4 py-2 rounded-xl text-sm font-semibold transition-all border flex items-center gap-2 ${
        active 
          ? "bg-primary text-white border-primary shadow-sm" 
          : "bg-transparent text-muted-foreground border-border hover:bg-muted"
      }`}
    >
      {dotColor && <div className={`w-2 h-2 rounded-full ${dotColor}`} />}
      {label}
    </button>
  )
}

function AlertCardItem({ alert, onSwipe }: { alert: Alert, onSwipe: (dir: 'left' | 'right') => void }) {
  const isResolved = alert.status === 'Resolved' || alert.status === 'False'
  
  const handleDragEnd = (event: any, info: any) => {
    const offset = info.offset.x;
    if (offset > 100) onSwipe('right')
    if (offset < -100) onSwipe('left')
  }

  const timeAgo = (dateStr: string) => {
    const diff = Math.floor((new Date().getTime() - new Date(dateStr).getTime()) / 60000)
    if (diff < 1) return 'Just now'
    if (diff < 60) return `${diff} min ago`
    return `${Math.floor(diff / 60)} hours ago`
  }

  const badgeColor = {
    RED: 'danger',
    ORANGE: 'warning',
    YELLOW: 'warning', 
    GREEN: 'success',
    GRAY: 'secondary'
  }[alert.risk] as any;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      className={`relative rounded-[20px] overflow-hidden ${isResolved ? 'opacity-60' : ''}`}
    >
      {/* Background for swipe actions */}
      <div className="absolute inset-0 flex justify-between items-center px-6 -z-10 bg-muted">
        <span className="text-danger font-bold text-sm">Reject</span>
        <span className="text-success font-bold text-sm">Solved</span>
      </div>

      <Link href={`/alerts/${alert.id}`} className="block relative z-10 bg-card active:scale-[0.98] transition-transform">
        <Card className="p-4 rounded-[20px] shadow-sm border border-border/50">
          <div className="flex justify-between items-start mb-3">
            <Badge variant={badgeColor} className="uppercase px-2 h-6 font-bold">{alert.risk}</Badge>
            <span className="text-sm font-bold text-primary bg-primary/10 px-2 rounded-lg py-0.5">{alert.confidence}% conf.</span>
          </div>
          <h3 className="font-bold text-foreground text-base mb-1">{alert.title}</h3>
          <p className="text-sm text-muted-foreground font-medium mb-3">
            📍 {alert.zone} &middot; 🕐 {timeAgo(alert.timestamp)}
          </p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${alert.status === 'New' ? 'bg-primary animate-pulse' : 'bg-muted-foreground'}`} />
            <span className="text-xs font-semibold text-muted-foreground">{alert.status}</span>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}
