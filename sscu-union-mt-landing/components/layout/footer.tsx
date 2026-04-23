import Image from "next/image"
import { eventMeta } from "@/data/event-meta"

export function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-slate-300 py-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="bg-white p-2 rounded-lg inline-block">
            <Image 
              src="/brand/sscu-logo.png" 
              alt="숭실사이버대학교 로고" 
              width={140} 
              height={42} 
              className="object-contain"
            />
          </div>
          <p className="text-sm text-slate-400 text-center md:text-left max-w-xs">
            {eventMeta.description}
          </p>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-2 text-sm">
          <p className="font-semibold text-white">{eventMeta.title}</p>
          <p>문의: {eventMeta.contact}</p>
          <p className="text-slate-500 mt-4">© {new Date().getFullYear()} Soongsil Cyber University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
