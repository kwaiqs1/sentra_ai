"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { X, Flashlight, Image as ImageIcon, Box, PackagePlus, AlertTriangle } from "lucide-react"
import { BottomSheet } from "@/components/ui/BottomSheet"
import { Button } from "@/components/ui/Button"

export default function ScannerScreen() {
  const router = useRouter()
  const [flashlightOn, setFlashlightOn] = React.useState(false)
  const [showResult, setShowResult] = React.useState(false)

  React.useEffect(() => {
    // Simulate successful scan after 3.5 seconds
    const timer = setTimeout(() => {
      setShowResult(true)
    }, 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex flex-col w-full h-full bg-black text-white relative animate-in fade-in duration-500 overflow-hidden">
      
      {/* Full-screen camera preview placeholder */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center overflow-hidden">
        {/* Vignette effect */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black/90 z-10 pointer-events-none" />
        
        {/* Mock camera environment details */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full border-[20px] border-white blur-3xl opacity-30" />
        </div>
      </div>

      {/* Top Controls */}
      <div className="relative z-20 flex justify-end p-6 pt-12">
        <button onClick={() => router.back()} className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/90 hover:bg-black/60 transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>
      
      {/* Scan Frame in the center */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-20 px-8">
        <div className="relative w-full max-w-[280px] aspect-square rounded-3xl">
          
          {/* 4 Corners framing */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white rounded-tl-3xl opacity-90 backdrop-blur-[2px]" />
          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-white rounded-tr-3xl opacity-90 backdrop-blur-[2px]" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-white rounded-bl-3xl opacity-90 backdrop-blur-[2px]" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white rounded-br-3xl opacity-90 backdrop-blur-[2px]" />

          {/* Animated Scan Line */}
          <motion.div
            className="absolute left-4 right-4 h-0.5 bg-primary shadow-[0_0_15px_rgba(37,99,235,1)]"
            animate={{ 
              top: ["10%", "90%", "10%"] 
            }}
            transition={{ 
              duration: 3, 
              ease: "linear", 
              repeat: Infinity 
            }}
          />

          <div className="absolute inset-0 flex items-center justify-center opacity-60">
            <span className="text-[10px] font-mono tracking-widest text-white/50 border border-dashed border-white/20 p-2 rounded">BARCODE AREA</span>
          </div>

        </div>

        <p className="mt-12 text-center font-medium bg-black/60 px-6 py-2.5 rounded-full backdrop-blur-md text-sm shadow-xl">
          Point the camera at the barcode
        </p>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-20 flex justify-evenly items-center p-8 pb-12 w-full max-w-sm mx-auto">
        <button 
          onClick={() => setFlashlightOn(!flashlightOn)}
          className={`flex flex-col items-center gap-2 transition-colors ${flashlightOn ? 'text-primary' : 'text-white'}`}
        >
          <div className={`w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-md ${flashlightOn ? 'bg-primary/20 border border-primary/50 shadow-lg shadow-primary/30' : 'bg-white/10'}`}>
            <Flashlight className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-semibold tracking-wide">Flash</span>
        </button>

        <button className="flex flex-col items-center gap-2 text-white/90">
          <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
            <ImageIcon className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-semibold tracking-wide">Gallery</span>
        </button>
      </div>

      {/* Result Bottom Sheet */}
      <BottomSheet isOpen={showResult} onClose={() => { setShowResult(false); router.back(); }}>
        <div className="flex flex-col h-full space-y-5 pb-8">
          
          <div className="flex gap-4">
            <div className="w-24 h-24 bg-muted border border-border rounded-2xl flex items-center justify-center pb-2 shrink-0">
              <Box className="w-10 h-10 text-muted-foreground/50" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-foreground">Milk 1L (Classic)</h3>
              <p className="text-sm text-muted-foreground font-medium mt-0.5">Dairy Product</p>
              <p className="text-2xl font-black text-primary mt-2 flex items-baseline gap-1">
                450 <span className="text-sm font-semibold text-primary/70">₸</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-2">
            <div className="bg-muted rounded-2xl p-4 flex flex-col gap-1">
              <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Barcode</span>
              <span className="font-mono font-bold text-foreground">84729103847</span>
            </div>
            <div className="bg-muted rounded-2xl p-4 flex flex-col gap-1">
              <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">In Stock</span>
              <span className="font-bold text-foreground">15 pcs</span>
            </div>
          </div>

          <div className="bg-danger/10 border border-danger/20 rounded-2xl p-4 flex items-start gap-3 mt-2">
            <AlertTriangle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-danger">Expires soon</p>
              <p className="text-xs font-medium text-danger/80 mt-1">This product expires in 2 days. Consider moving to front shelves or applying a discount.</p>
            </div>
          </div>

          <div className="flex-1" />

          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="h-14 font-bold border-2 rounded-2xl flex-1" onClick={() => { setShowResult(false); router.back(); }}>
              Close
            </Button>
            <Button className="h-14 rounded-2xl font-bold text-base shadow-lg shadow-primary/30 flex-[2]" onClick={() => {
              alert('Added to restock/discount list!');
              setShowResult(false);
              router.back();
            }}>
              <PackagePlus className="w-5 h-5 mr-2" /> Add to List
            </Button>
          </div>

        </div>
      </BottomSheet>
      
    </div>
  )
}
