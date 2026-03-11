"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Users, AlertTriangle, Lock, PhoneCall, Check, Timer, Map as MapIcon, ShieldAlert } from "lucide-react"
import { AppHeader } from "@/components/features/AppHeader"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { BottomSheet } from "@/components/ui/BottomSheet"

interface Zone {
  id: string;
  name: string;
  peopleCount: number;
  activeAlerts: number;
  avgTime: string;
  status: "normal" | "alert" | "warning" | "locked";
}

export default function MonitorScreen() {
  const [zones, setZones] = React.useState<Zone[]>([])
  const [loading, setLoading] = React.useState(true)
  const [selectedZone, setSelectedZone] = React.useState<Zone | null>(null)
  const [callStatus, setCallStatus] = React.useState<'idle' | 'calling' | 'success'>('idle')

  React.useEffect(() => {
    fetch('/api/zones')
      .then(res => res.json())
      .then(data => {
        setZones(data.zones)
        setLoading(false)
      })
  }, [])

  const activeAlertsCount = zones.reduce((acc, curr) => acc + curr.activeAlerts, 0)

  const handleCallConsultant = () => {
    setCallStatus('calling')
    setTimeout(() => {
      setCallStatus('success')
      setTimeout(() => setCallStatus('idle'), 3000)
    }, 1500)
  }

  return (
    <div className="flex flex-col w-full h-full animate-in fade-in duration-500 bg-background">
      <AppHeader
        title="Monitoring"
        rightElement={
          <Badge variant={activeAlertsCount > 0 ? "danger" : "secondary"}>
            {activeAlertsCount} active alerts
          </Badge>
        }
      />
      
      <div className="flex-1 flex flex-col pt-4 px-5 overflow-hidden pb-32 w-full max-w-md mx-auto">
        
        {/* Store Map */}
        <h3 className="text-sm font-bold tracking-widest text-foreground/80 uppercase mb-4 flex items-center justify-between">
          <span>Store Map</span> <MapIcon className="w-4 h-4 text-muted-foreground mr-1" />
        </h3>
        
        <div className="grid grid-cols-2 grid-rows-3 gap-4 flex-none mb-8">
          {loading ? (
            Array(6).fill(0).map((_, i) => <div key={i} className="bg-muted rounded-[20px] aspect-video border border-border/50 animate-pulse" />)
          ) : (
            zones.map((zone, i) => (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedZone(zone)}
                className={`relative bg-card rounded-[20px] p-4 border-2 cursor-pointer transition-all active:scale-[0.98] ${
                  zone.status === 'alert' ? 'border-danger/50 shadow-[0_4px_20px_rgba(239,68,68,0.15)] bg-danger/5' :
                  zone.status === 'warning' ? 'border-[#F97316]/50 shadow-[0_4px_20px_rgba(249,115,22,0.1)] bg-[#F97316]/5' :
                  zone.status === 'locked' ? 'border-border/50 bg-muted/60' :
                  'border-border/40 hover:border-primary/40 hover:shadow-md hover:bg-muted/30'
                }`}
              >
                {/* Status Indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5">
                  {zone.status === 'alert' && <AlertTriangle className="w-5 h-5 text-danger animate-pulse" />}
                  {zone.status === 'warning' && <AlertTriangle className="w-5 h-5 text-[#F97316]" />}
                  {zone.status === 'locked' && <Lock className="w-4 h-4 text-muted-foreground" />}
                </div>

                {/* People Count */}
                <div className="mt-8 flex items-end justify-between">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-widest mb-1 max-w-[90px] truncate">{zone.name}</span>
                    <div className="flex items-center gap-1.5 text-foreground font-bold">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      {zone.peopleCount}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Active Alerts Section */}
        <h3 className="text-sm font-bold tracking-widest text-danger uppercase mb-4 flex items-center justify-between">
          <span>Active Loitering</span> <ShieldAlert className="w-4 h-4 mr-1" />
        </h3>
        <div className="flex-1 overflow-y-auto space-y-4 pb-8">
          {zones.filter(z => z.activeAlerts > 0).map(zone => (
            <Card key={`alert-${zone.id}`} className="p-5 border-danger/30 shadow-[0_4px_20px_rgba(239,68,68,0.08)] relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-danger" />
              <div className="flex justify-between items-start mb-3 pl-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-danger animate-pulse" />
                  <span className="font-bold text-foreground text-lg tracking-tight">Zone: <span className="text-danger">{zone.name}</span></span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 mb-5 pl-2 text-muted-foreground">
                <Timer className="w-4 h-4" />
                <span className="text-sm font-medium">Time spent: <span className="text-foreground font-bold">5:42</span></span>
              </div>
              
              <Button 
                variant="default" 
                className={`w-full font-bold h-[52px] shadow-md transition-all rounded-xl ${
                  callStatus === 'success' ? 'bg-success hover:bg-success text-white' : ''
                }`}
                onClick={handleCallConsultant}
                disabled={callStatus !== 'idle'}
              >
                {callStatus === 'idle' && <><PhoneCall className="w-5 h-5 mr-2" /> Call a consultant</>}
                {callStatus === 'calling' && <><PhoneCall className="w-5 h-5 mr-2 animate-bounce" /> Calling...</>}
                {callStatus === 'success' && <><Check className="w-5 h-5 mr-2" /> Consultant notified</>}
              </Button>
            </Card>
          ))}
          {!loading && zones.filter(z => z.activeAlerts > 0).length === 0 && (
            <div className="text-center p-12 text-muted-foreground mt-4">
              <Check className="w-16 h-16 mx-auto mb-4 text-success/40" />
              <p className="font-bold text-lg text-foreground tracking-tight">No active loitering</p>
              <p className="text-sm font-medium mt-1">All store zones are clear.</p>
            </div>
          )}
        </div>

      </div>

      {/* Zone Detail Bottom Sheet */}
      <BottomSheet isOpen={!!selectedZone} onClose={() => setSelectedZone(null)} title="Zone Information">
        {selectedZone && (
          <div className="space-y-6 pb-6">
            <div className="flex items-center gap-3">
              <div className={`p-4 rounded-2xl ${selectedZone.status === 'locked' ? 'bg-muted text-muted-foreground' : 'bg-primary/10 text-primary'}`}>
                {selectedZone.status === 'locked' ? <Lock className="w-8 h-8" /> : <MapIcon className="w-8 h-8" />}
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight text-foreground">{selectedZone.name}</h2>
                <span className="text-sm font-semibold text-muted-foreground uppercase">{selectedZone.status}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted rounded-2xl p-4 flex flex-col gap-1">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">People</span>
                </div>
                <span className="text-2xl font-bold text-foreground">{selectedZone.peopleCount}</span>
              </div>
              <div className="bg-muted rounded-2xl p-4 flex flex-col gap-1">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Timer className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Avg Time</span>
                </div>
                <span className="text-2xl font-bold text-foreground">{selectedZone.avgTime}</span>
              </div>
            </div>

            <div className={`rounded-2xl p-4 flex items-center justify-between ${selectedZone.activeAlerts > 0 ? 'bg-danger/10 text-danger border border-danger/20' : 'bg-success/10 text-success border border-success/20'}`}>
              <div className="flex items-center gap-2">
                {selectedZone.activeAlerts > 0 ? <AlertTriangle className="w-5 h-5" /> : <Check className="w-5 h-5" />}
                <span className="font-bold">Alerts Today</span>
              </div>
              <span className="text-xl font-black">{selectedZone.activeAlerts}</span>
            </div>

            <div>
              <h3 className="text-xs font-bold text-muted-foreground tracking-wide uppercase mb-3">Today&apos;s History</h3>
              <div className="border border-border rounded-2xl divide-y divide-border/50">
                <div className="p-3 text-sm flex justify-between items-center">
                  <span className="font-medium">Motion detected</span>
                  <span className="text-xs text-muted-foreground">10:42</span>
                </div>
                <div className="p-3 text-sm flex justify-between items-center text-warning font-medium">
                  <span>Loitering alert (cleared)</span>
                  <span className="text-xs text-warning/80">14:15</span>
                </div>
                <div className="p-3 text-sm flex justify-between items-center">
                  <span className="font-medium">Guard checked zone</span>
                  <span className="text-xs text-muted-foreground">14:20</span>
                </div>
              </div>
            </div>
            
            <Button className="w-full h-12 rounded-xl font-bold" onClick={() => setSelectedZone(null)}>Close</Button>
          </div>
        )}
      </BottomSheet>
      
    </div>
  )
}
