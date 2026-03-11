"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, SlidersHorizontal, Package, AlertTriangle, AlertCircle, Clock, CheckCircle2 } from "lucide-react"
import { AppHeader } from "@/components/features/AppHeader"
import { Card } from "@/components/ui/Card"
import { Skeleton } from "@/components/ui/Skeleton"

type FilterType = 'ALL' | 'URGENT' | 'SOON' | 'NORMAL' | 'OVERDUE';

export default function InventoryScreen() {
  const [products, setProducts] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)
  const [activeFilter, setActiveFilter] = React.useState<FilterType>('ALL')

  React.useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products)
        setLoading(false)
      })
  }, [])

  const getUrgencyParams = (days: number) => {
    if (days < 0) return { type: 'OVERDUE', color: 'bg-muted-foreground', text: 'Overdue', icon: AlertCircle }
    if (days < 3) return { type: 'URGENT', color: 'bg-danger', text: '< 3 days', icon: AlertTriangle }
    if (days <= 7) return { type: 'SOON', color: 'bg-[#F59E0B]', text: '3-7 days', icon: Clock }
    return { type: 'NORMAL', color: 'bg-success', text: '> 7 days', icon: CheckCircle2 }
  }

  const counts = {
    ALL: products.length,
    URGENT: products.filter(p => getUrgencyParams(p.expiresInDays).type === 'URGENT').length,
    SOON: products.filter(p => getUrgencyParams(p.expiresInDays).type === 'SOON').length,
    NORMAL: products.filter(p => getUrgencyParams(p.expiresInDays).type === 'NORMAL').length,
    OVERDUE: products.filter(p => getUrgencyParams(p.expiresInDays).type === 'OVERDUE').length,
  }

  const filteredProducts = products.filter(p => 
    activeFilter === 'ALL' || getUrgencyParams(p.expiresInDays).type === activeFilter
  );

  return (
    <div className="flex flex-col w-full h-full animate-in fade-in duration-500 bg-background">
      <AppHeader
        title="Products"
        rightElement={
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-foreground" />
          </button>
        }
      />
      
      <div className="flex-1 flex flex-col pt-4 overflow-hidden w-full max-w-md mx-auto">
        
        {/* Search Bar */}
        <div className="px-5 mb-5 shrink-0">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by name or barcode" 
              className="w-full h-[52px] pl-12 pr-4 rounded-xl mb-1 bg-card border border-border/50 text-foreground placeholder-muted-foreground outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="px-5 flex gap-3 overflow-x-auto no-scrollbar pb-2 shrink-0">
          <FilterTab label="Everything" active={activeFilter === 'ALL'} onClick={() => setActiveFilter('ALL')} />
          <FilterTab label="Urgent" active={activeFilter === 'URGENT'} onClick={() => setActiveFilter('URGENT')} dotColor="bg-danger" />
          <FilterTab label="Coming soon" active={activeFilter === 'SOON'} onClick={() => setActiveFilter('SOON')} dotColor="bg-[#F59E0B]" />
          <FilterTab label="Normal" active={activeFilter === 'NORMAL'} onClick={() => setActiveFilter('NORMAL')} dotColor="bg-success" />
          <FilterTab label="Overdue" active={activeFilter === 'OVERDUE'} onClick={() => setActiveFilter('OVERDUE')} dotColor="bg-muted-foreground" />
        </div>

        {/* Summary Cards */}
        <div className="px-5 mt-4 grid flex-none overflow-x-auto auto-cols-[30%] grid-flow-col gap-3 no-scrollbar pb-2 shrink-0">
          <SummaryCard count={counts.URGENT} label="<3 days" color="text-danger" bg="bg-danger/10" dot="bg-danger" />
          <SummaryCard count={counts.SOON} label="3-7 days" color="text-[#F59E0B]" bg="bg-[#F59E0B]/10" dot="bg-[#F59E0B]" />
          <SummaryCard count={counts.NORMAL} label=">7 days" color="text-success" bg="bg-success/10" dot="bg-success" />
          <SummaryCard count={counts.OVERDUE} label="Overdue" color="text-muted-foreground" bg="bg-muted" dot="bg-muted-foreground" />
        </div>

        {/* Product List */}
        <div className="flex-1 overflow-y-auto px-5 mt-4 space-y-4 pb-32">
          <AnimatePresence mode="popLayout">
            {loading ? (
              [1, 2, 3].map(i => (
                <Card key={i} className="p-4 flex gap-4">
                  <Skeleton className="w-[68px] h-[68px] rounded-xl shrink-0" />
                  <div className="flex-1 space-y-2 mt-1">
                    <Skeleton className="w-3/4 h-5" />
                    <Skeleton className="w-1/2 h-4" />
                    <div className="flex gap-2 pt-2">
                      <Skeleton className="w-16 h-6 rounded-md" />
                      <Skeleton className="w-16 h-6 rounded-md" />
                    </div>
                  </div>
                </Card>
              ))
            ) : filteredProducts.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center p-12 text-center text-muted-foreground mt-8"
                >
                  <Package className="w-16 h-16 mb-4 opacity-40 text-muted-foreground" />
                  <p className="font-bold text-lg text-foreground tracking-tight">No products found</p>
                  <p className="text-sm font-medium mt-1 max-w-[200px]">There are no products matching this filter.</p>
                </motion.div>
            ) : (
              filteredProducts.map(product => {
                const urgency = getUrgencyParams(product.expiresInDays);
                const isOverdue = product.expiresInDays < 0;

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={product.id}
                  >
                    <Card className={`p-4 flex flex-col md:flex-row gap-4 border-border/40 hover:shadow-md transition-all cursor-pointer ${isOverdue ? 'opacity-70 bg-muted/30' : ''}`}>
                      <div className="flex items-start gap-4">
                        <div className="w-[68px] h-[68px] rounded-2xl bg-muted/60 flex items-center justify-center shrink-0 border border-border/50">
                          <Package className="w-8 h-8 text-muted-foreground/60" />
                        </div>
                        <div className="flex-1">
                          <h3 className={`font-bold text-base tracking-tight ${isOverdue ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                            {product.name}
                          </h3>
                          <p className="text-sm text-muted-foreground font-medium mt-0.5">{product.description}</p>
                          
                          <div className="flex flex-wrap items-center gap-2 mt-3.5">
                            <span className={`flex items-center gap-1.5 px-2.5 py-1 ${urgency.color} text-white rounded-md text-xs font-bold leading-none shadow-sm`}>
                              <urgency.icon className="w-3.5 h-3.5 stroke-[2.5]" />
                              {isOverdue ? 'Expired' : `${product.expiresInDays} days left`}
                            </span>
                            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-muted/80 text-foreground rounded-md text-xs font-bold leading-none border border-border/40">
                              📦 {product.stock} in stock
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )
              })
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  )
}

function FilterTab({ label, active, onClick, dotColor }: { label: string, active: boolean, onClick: () => void, dotColor?: string }) {
  return (
    <button
      onClick={onClick}
      className={`snap-start px-4 py-2 rounded-xl text-sm font-semibold transition-all border flex items-center gap-2 shrink-0 ${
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

function SummaryCard({ count, label, color, bg, dot }: { count: number, label: string, color: string, bg: string, dot: string }) {
  return (
    <div className={`p-3 rounded-[16px] border border-border/40 ${bg} flex flex-col gap-1 items-start justify-center shadow-sm`}>
      <div className={`flex items-center gap-2 ${color}`}>
        <div className={`w-2 h-2 rounded-full ${dot} shadow-sm`} />
        <span className="text-xl font-black tracking-tighter tabular-nums leading-none">{count}</span>
      </div>
      <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-80">{label}</span>
    </div>
  )
}
