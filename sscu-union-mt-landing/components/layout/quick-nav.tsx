"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUp, Calendar, MapPin, Bus } from "lucide-react"
import { cn } from "@/lib/utils"

export function QuickNav() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  return (
    <div 
      className={cn(
        "fixed bottom-6 right-6 flex flex-col gap-2 z-50 transition-all duration-300",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      )}
    >
      <div className="bg-white border border-slate-200 rounded-full shadow-lg p-1 flex flex-col gap-1">
        <Link href="#shuttle" className="p-3 text-slate-500 hover:text-(--color-primary) hover:bg-slate-100 rounded-full transition-colors" title="셔틀 안내">
          <Bus className="w-5 h-5" />
        </Link>
        <Link href="#schedule" className="p-3 text-slate-500 hover:text-(--color-primary) hover:bg-slate-100 rounded-full transition-colors" title="일정표">
          <Calendar className="w-5 h-5" />
        </Link>
        <Link href="#locations" className="p-3 text-slate-500 hover:text-(--color-primary) hover:bg-slate-100 rounded-full transition-colors" title="장소 안내">
          <MapPin className="w-5 h-5" />
        </Link>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-3 text-slate-500 hover:text-(--color-primary) hover:bg-slate-100 rounded-full transition-colors"
          title="맨 위로"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
