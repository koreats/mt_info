"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { eventMeta } from "@/data/event-meta"
import { Calendar, MapPin } from "lucide-react"

export function Hero() {
  return (
    <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-slate-50">
      {/* Decorative gradient background placeholder since image generation failed */}
      <div className="absolute inset-0 bg-gradient-to-b from-teal-50 to-sky-50 opacity-80" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-sky-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container relative z-10 mx-auto px-4 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-slate-200 text-sm font-medium text-(--color-primary) mb-6 shadow-sm backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-(--color-primary)"></span>
          </span>
          {eventMeta.slogan}
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6"
        >
          {eventMeta.title.split(' ').map((word, i) => (
            <span key={i} className="inline-block mr-3 md:mr-4 last:mr-0">
              {word === '연합MT' ? (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-(--color-primary) to-sky-500">
                  {word}
                </span>
              ) : word}
            </span>
          ))}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10"
        >
          {eventMeta.description}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 text-sm font-medium text-slate-600 bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-white shadow-sm mb-10"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-(--color-primary)" />
            {eventMeta.date}
          </div>
          <div className="hidden sm:block w-1 h-1 bg-slate-300 rounded-full" />
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-(--color-primary)" />
            {eventMeta.location}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Button size="lg" className="w-full sm:w-auto text-base rounded-full shadow-lg shadow-teal-500/20" asChild>
            <a href="#shuttle">셔틀 바로보기</a>
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto text-base rounded-full bg-white/80 backdrop-blur-sm" asChild>
            <a href="#schedule">전체 일정 보기</a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
