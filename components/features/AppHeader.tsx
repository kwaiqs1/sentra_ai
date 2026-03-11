import * as React from "react"
import { Bell } from "lucide-react"
import { cn } from "@/lib/utils"

export interface AppHeaderProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  showNotifications?: boolean;
  unreadCount?: number;
  rightElement?: React.ReactNode;
  leftElement?: React.ReactNode;
  className?: string;
}

export function AppHeader({ 
  title, 
  subtitle, 
  showNotifications = false, 
  unreadCount = 0,
  rightElement,
  leftElement,
  className 
}: AppHeaderProps) {
  return (
    <header className={cn("sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-border/50", className)}>
      <div className="flex h-16 items-center justify-between px-4 max-w-md mx-auto">
        <div className="flex items-center gap-3">
          {leftElement}
          <div className="flex flex-col flex-1 min-w-0">
            {title && (
              <h1 className="text-xl font-bold tracking-tight text-foreground truncate">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-xs text-muted-foreground truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {rightElement}
          {showNotifications && (
            <button className="relative p-2 rounded-full hover:bg-muted transition-colors">
              <Bell className="h-6 w-6 text-foreground" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white ring-2 ring-background">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
