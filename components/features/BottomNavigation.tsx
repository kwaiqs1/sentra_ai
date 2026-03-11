"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Bell, Package, Eye, Scan } from "lucide-react"
import { cn } from "@/lib/utils"

export function BottomNavigation() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/alerts", icon: Bell, label: "Alerts" },
    // Center FAB will be handled specially
    { href: "/inventory", icon: Package, label: "Inventory" },
    { href: "/monitor", icon: Eye, label: "Monitor" },
  ]

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-card border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">
      <div className="max-w-md mx-auto px-6 h-20 flex items-center justify-between relative">
        
        {/* Left items */}
        <NavItem 
          href={navItems[0].href} 
          icon={navItems[0].icon} 
          label={navItems[0].label} 
          isActive={pathname === navItems[0].href} 
        />
        <NavItem 
          href={navItems[1].href} 
          icon={navItems[1].icon} 
          label={navItems[1].label} 
          isActive={pathname.startsWith("/alerts")} 
        />

        {/* Center FAB space */}
        <div className="w-16 flex items-center justify-center -mt-8 relative z-50">
          <Link href="/scanner" className="focus:outline-none group">
            <div className={cn(
              "h-14 w-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 group-hover:scale-105",
              pathname === "/scanner" ? "bg-primary text-white" : "bg-primary text-white"
            )}>
              <Scan className="h-7 w-7" />
            </div>
            <span className="text-[10px] font-medium mt-1.5 block text-center text-muted-foreground group-hover:text-primary transition-colors">
              Scanner
            </span>
          </Link>
        </div>

        {/* Right items */}
        <NavItem 
          href={navItems[2].href} 
          icon={navItems[2].icon} 
          label={navItems[2].label} 
          isActive={pathname.startsWith("/inventory")} 
        />
        <NavItem 
          href={navItems[3].href} 
          icon={navItems[3].icon} 
          label={navItems[3].label} 
          isActive={pathname.startsWith("/monitor")} 
        />

      </div>
    </div>
  )
}

function NavItem({ href, icon: Icon, label, isActive }: { href: string; icon: any; label: string; isActive: boolean }) {
  return (
    <Link 
      href={href} 
      className="flex flex-col items-center justify-center w-14 gap-1 focus:outline-none group"
    >
      <div className={cn(
        "p-1.5 rounded-xl transition-all duration-200",
        isActive ? "text-primary bg-primary/10" : "text-muted-foreground group-hover:text-primary group-hover:bg-primary/5"
      )}>
        <Icon className={cn("h-6 w-6", isActive && "stroke-[2.5px]")} />
      </div>
      <span className={cn(
        "text-[10px] font-medium transition-colors",
        isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"
      )}>
        {label}
      </span>
    </Link>
  )
}
