"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, Bell, Volume2, Moon, Globe, Info, LogOut, Check, User } from "lucide-react"
import { useTheme } from "next-themes"
import { AppHeader } from "@/components/features/AppHeader"
import { useAppStore } from "@/lib/store"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

export default function SettingsScreen() {
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const { notificationsEnabled, soundEnabled, toggleNotifications, toggleSound, storeName } = useAppStore()
  const [lang, setLang] = React.useState('EN')

  // Prevent hydration mismatch for next-themes
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const isDarkMode = mounted && theme === 'dark'
  const displayStoreName = storeName || 'Manager'

  return (
    <div className="flex flex-col w-full h-full animate-in slide-in-from-right-4 duration-300 bg-background text-foreground">
      <AppHeader
        leftElement={
          <button onClick={() => router.back()} className="flex items-center text-primary group font-medium px-2 py-2 -ml-2 rounded-xl hover:bg-muted/50 transition-colors active:scale-95">
            <ChevronLeft className="w-6 h-6 mr-1" />
            <span className="text-base">Back</span>
          </button>
        }
        title="Settings"
        className="border-none"
      />
      
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-8 pb-32 w-full max-w-md mx-auto">
        
        {/* Profile Section */}
        <Card className="p-8 flex flex-col items-center justify-center text-center shadow-md shadow-primary/5 border-primary/10 bg-gradient-to-b from-card to-card/50">
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-primary to-primary-dark p-1.5 mb-5 shadow-xl transition-transform hover:scale-105">
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center border-4 border-background">
              <span className="text-3xl font-black text-primary">
                {displayStoreName.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
          <h2 className="text-2xl font-black tracking-tight">{displayStoreName}</h2>
          <p className="text-muted-foreground font-medium text-sm mt-1.5">Store Management</p>
          <div className="mt-5 bg-muted/80 px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-widest text-muted-foreground border border-border/50">
            Sentra AI Partner
          </div>
        </Card>

        {/* Settings List */}
        <div className="space-y-4">
          <h3 className="text-xs font-black tracking-widest text-muted-foreground uppercase ml-2">Preferences</h3>
          
          <Card className="divide-y divide-border/40 rounded-[20px] overflow-hidden border-border/50 shadow-sm">
            
            {/* Notifications */}
            <div className="flex items-center justify-between p-5 bg-card active:bg-muted/50 transition-colors cursor-pointer" onClick={toggleNotifications}>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl text-primary">
                  <Bell className="w-5 h-5" />
                </div>
                <span className="font-bold text-base">Notifications</span>
              </div>
              <Switch checked={notificationsEnabled} onCheckedChange={toggleNotifications} />
            </div>

            {/* Sound */}
            <div className="flex items-center justify-between p-5 bg-card active:bg-muted/50 transition-colors cursor-pointer" onClick={toggleSound}>
              <div className="flex items-center gap-4">
                <div className="bg-[#10B981]/10 p-2.5 rounded-xl text-[#10B981]">
                  <Volume2 className="w-5 h-5" />
                </div>
                <span className="font-bold text-base">Alert Sounds</span>
              </div>
              <Switch checked={soundEnabled} onCheckedChange={toggleSound} />
            </div>

            {/* Dark Theme */}
            <div className="flex items-center justify-between p-5 bg-card active:bg-muted/50 transition-colors cursor-pointer" onClick={() => setTheme(isDarkMode ? 'light' : 'dark')}>
              <div className="flex items-center gap-4">
                <div className="bg-foreground/10 p-2.5 rounded-xl text-foreground">
                  <Moon className="w-5 h-5" />
                </div>
                <span className="font-bold text-base">Dark Theme</span>
              </div>
              <Switch checked={isDarkMode} onCheckedChange={() => setTheme(isDarkMode ? 'light' : 'dark')} />
            </div>

            {/* Language */}
            <div className="flex items-center justify-between p-5 bg-card active:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-[#3B82F6]/10 p-2.5 rounded-xl text-[#3B82F6]">
                  <Globe className="w-5 h-5" />
                </div>
                <span className="font-bold text-base">Language</span>
              </div>
              <div className="flex bg-muted/80 rounded-lg p-1 border border-border/40">
                <button 
                  onClick={() => setLang('RU')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-all ${lang === 'RU' ? 'bg-card text-foreground shadow-sm scale-105' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  RU
                </button>
                <button 
                  onClick={() => setLang('EN')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-all ${lang === 'EN' ? 'bg-card text-foreground shadow-sm scale-105' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  EN
                </button>
              </div>
            </div>

          </Card>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-black tracking-widest text-muted-foreground uppercase ml-2">System</h3>
          
          <Card className="divide-y divide-border/40 rounded-[20px] overflow-hidden border-border/50 shadow-sm">
            {/* About */}
            <button className="w-full flex items-center justify-between p-5 bg-card hover:bg-muted/30 active:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-muted p-2.5 rounded-xl text-muted-foreground border border-border/40">
                  <Info className="w-5 h-5" />
                </div>
                <span className="font-bold text-base">About Sentra.AI</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-muted-foreground rotate-180" />
            </button>
          </Card>
        </div>

        {/* Logout */}
        <Button 
          variant="outline" 
          className="w-full h-[56px] rounded-xl border-danger/30 text-danger hover:bg-danger/5 hover:border-danger/50 active:scale-[0.98] flex items-center justify-center gap-2 mt-10 font-black tracking-wide bg-danger/5"
        >
          <LogOut className="w-5 h-5 stroke-[2.5]" />
          LOG OUT
        </Button>

      </div>
    </div>
  )
}

function Switch({ checked, onCheckedChange }: { checked: boolean; onCheckedChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onCheckedChange}
      className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        checked ? "bg-primary" : "bg-muted-foreground/30"
      }`}
    >
      <span
        className={`pointer-events-none block h-6 w-6 rounded-full bg-white shadow-lg ring-0 transition-transform ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  )
}
