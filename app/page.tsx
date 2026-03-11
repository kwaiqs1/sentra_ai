"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Bell, ShieldCheck, AlertTriangle, Scan, Calendar, Map, BarChart2, ChevronRight, Activity } from "lucide-react"
import { AppHeader } from "@/components/features/AppHeader"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Skeleton } from "@/components/ui/Skeleton"
import { useAppStore } from "@/lib/store"

export default function Home() {
  const { unreadCount, storeName, hasCompletedOnboarding } = useAppStore()
  const [events, setEvents] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)
  const router = useRouter()

  React.useEffect(() => {
    if (!hasCompletedOnboarding) {
      router.replace('/onboarding')
    }
  }, [hasCompletedOnboarding, router])

  React.useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(data => {
        setEvents(data.events)
        setLoading(false)
      })
  }, [])

  const currentDate = new Intl.DateTimeFormat('en-US', { 
    weekday: 'long', month: 'long', day: 'numeric' 
  }).format(new Date())

  const displayStoreName = storeName || 'Manager'

  if (!hasCompletedOnboarding) return <div className="min-h-screen bg-background" />

  return (
    <div className="flex flex-col w-full h-full animate-in fade-in duration-500">
      <AppHeader
        leftElement={
          <Link href="/settings" className="mr-3 block">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-primary-dark p-[2px] shadow-sm transition-transform active:scale-95">
              <div className="w-full h-full rounded-full bg-card border-2 border-background flex items-center justify-center">
                <span className="text-primary font-extrabold text-sm">
                  {storeName ? storeName.charAt(0).toUpperCase() : 'M'}
                </span>
              </div>
            </div>
          </Link>
        }
        title={<span className="font-semibold text-lg max-w-[160px] truncate block">{storeName || 'Manager'}</span>}
        subtitle={<span className="text-muted-foreground font-medium text-xs">{currentDate}</span>}
        showNotifications
        unreadCount={unreadCount}
      />
      
      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-8 pb-32 w-full max-w-md mx-auto">
        
        {/* Store Status Card */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <Card className="bg-gradient-to-br from-primary to-primary-dark border-none text-white overflow-hidden relative rounded-[24px] shadow-[0_8px_30px_rgba(37,99,235,0.2)]">
            <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
              <ShieldCheck className="w-32 h-32 -mt-4 -mr-4" />
            </div>
            <div className="p-6 flex flex-col gap-4 relative z-10">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black tracking-tight">{displayStoreName}</h2>
                <span className="bg-[#10B981]/20 text-[#10B981] px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 border border-[#10B981]/30 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  Online
                </span>
              </div>
              <p className="text-white/90 text-sm font-medium">System is monitoring securely</p>
            </div>
          </Card>
        </motion.div>

        {/* Stats Row */}
        <motion.div 
          className="grid grid-cols-3 gap-3"
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
        >
          <Card className="p-5 flex flex-col items-center justify-center text-center gap-2.5 rounded-[20px] shadow-sm border-border/40 hover:shadow-md transition-shadow">
            <div className="bg-danger/10 p-2.5 rounded-full">
              <AlertTriangle className="w-5 h-5 text-danger" />
            </div>
            <div>
              <p className="text-2xl font-black tracking-tight text-foreground leading-none mb-1">12</p>
              <p className="text-[10px] text-muted-foreground font-extrabold uppercase tracking-widest leading-none">Alerts</p>
            </div>
          </Card>
          <Card className="p-5 flex flex-col items-center justify-center text-center gap-2.5 rounded-[20px] shadow-sm border-border/40 hover:shadow-md transition-shadow">
            <div className="bg-warning/10 p-2.5 rounded-full">
              <Activity className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-black tracking-tight text-foreground leading-none mb-1">3</p>
              <p className="text-[10px] text-muted-foreground font-extrabold uppercase tracking-widest leading-none">Process</p>
            </div>
          </Card>
          <Card className="p-5 flex flex-col items-center justify-center text-center gap-2.5 rounded-[20px] shadow-sm border-border/40 hover:shadow-md transition-shadow">
            <div className="bg-success/10 p-2.5 rounded-full">
              <ShieldCheck className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-black tracking-tight text-foreground leading-none mb-1">8</p>
              <p className="text-[10px] text-muted-foreground font-extrabold uppercase tracking-widest leading-none">Solved</p>
            </div>
          </Card>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
          <h3 className="text-xs font-black tracking-widest text-muted-foreground uppercase mb-3 flex items-center justify-between ml-1">
            Risk Distribution
          </h3>
          <Card className="p-6 rounded-[24px] border-border/40 shadow-sm">
            <div className="h-4 w-full bg-muted rounded-full overflow-hidden flex border border-border/50">
              <div className="bg-success h-full transition-all" style={{ width: '60%' }} />
              <div className="bg-warning h-full transition-all" style={{ width: '25%' }} />
              <div className="bg-[#F97316] h-full transition-all" style={{ width: '10%' }} />
              <div className="bg-danger h-full transition-all" style={{ width: '5%' }} />
            </div>
            <div className="flex justify-between items-center mt-5 text-[11px] font-bold uppercase tracking-wider">
              <div className="flex items-center gap-1.5 text-success">
                <div className="w-2.5 h-2.5 rounded-full bg-success shadow-sm" /> 60%
              </div>
              <div className="flex items-center gap-1.5 text-warning">
                <div className="w-2.5 h-2.5 rounded-full bg-warning shadow-sm" /> 25%
              </div>
              <div className="flex items-center gap-1.5 text-[#F97316]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#F97316] shadow-sm" /> 10%
              </div>
              <div className="flex items-center gap-1.5 text-danger">
                <div className="w-2.5 h-2.5 rounded-full bg-danger shadow-sm" /> 5%
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
          <div className="flex items-center justify-between mb-3 ml-1">
            <h3 className="text-xs font-black tracking-widest text-muted-foreground uppercase">Last Events</h3>
            <button className="text-xs text-primary font-bold flex items-center hover:underline hover:text-primary-dark transition-colors">
              Show all <ChevronRight className="w-4 h-4 ml-0.5" />
            </button>
          </div>
          <Card className="overflow-hidden rounded-[24px] border-border/40 shadow-sm">
            {loading ? (
              <div className="p-5 space-y-5">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex gap-4 items-center">
                    <Skeleton className="w-12 h-12 rounded-full shrink-0" />
                    <div className="space-y-2.5 flex-1">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-border/40">
                {events.slice(0, 3).map((event) => (
                  <div key={event.id} className="p-5 flex items-center gap-5 hover:bg-muted/30 transition-colors cursor-pointer group">
                    <div className="bg-primary/10 p-3 rounded-full text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all border border-primary/10">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-foreground leading-tight">{event.title}</p>
                      <p className="text-xs font-semibold text-muted-foreground mt-1">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
          <h3 className="text-xs font-black tracking-widest text-muted-foreground uppercase mb-3 ml-1">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/scanner" className="active:scale-[0.98] transition-transform block">
              <Card className="flex flex-col items-center justify-center text-center p-6 gap-3.5 hover:bg-primary hover:text-white transition-all group cursor-pointer border-transparent shadow-[0_4px_20px_rgba(37,99,235,0.08)] rounded-[24px] h-full">
                <div className="bg-primary/10 p-3.5 rounded-2xl group-hover:bg-white/20 transition-colors shadow-sm">
                  <Scan className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <span className="text-sm font-bold tracking-tight">Scan Goods</span>
              </Card>
            </Link>
            <Link href="/inventory" className="active:scale-[0.98] transition-transform block">
              <Card className="flex flex-col items-center justify-center text-center p-6 gap-3.5 hover:border-primary/50 hover:bg-muted/30 hover:shadow-md transition-all cursor-pointer rounded-[24px] border-border/40 h-full">
                <div className="bg-muted p-3.5 rounded-2xl text-muted-foreground shadow-sm">
                  <Calendar className="w-7 h-7" />
                </div>
                <span className="text-sm font-bold text-foreground tracking-tight">Check Deadlines</span>
              </Card>
            </Link>
            <Link href="/monitor" className="active:scale-[0.98] transition-transform block">
              <Card className="flex flex-col items-center justify-center text-center p-6 gap-3.5 hover:border-primary/50 hover:bg-muted/30 hover:shadow-md transition-all cursor-pointer rounded-[24px] border-border/40 h-full">
                <div className="bg-muted p-3.5 rounded-2xl text-muted-foreground shadow-sm">
                  <Map className="w-7 h-7" />
                </div>
                <span className="text-sm font-bold text-foreground tracking-tight">Store Zones</span>
              </Card>
            </Link>
            <div className="active:scale-[0.98] transition-transform block">
              <Card className="flex flex-col items-center justify-center text-center p-6 gap-3.5 hover:border-primary/50 hover:bg-muted/30 hover:shadow-md transition-all cursor-pointer opacity-70 rounded-[24px] border-border/40 h-full">
                <div className="bg-muted p-3.5 rounded-2xl text-muted-foreground shadow-sm">
                  <BarChart2 className="w-7 h-7" />
                </div>
                <span className="text-sm font-bold text-foreground tracking-tight">Generate Report</span>
              </Card>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
