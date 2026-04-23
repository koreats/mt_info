import { scheduleDay1, scheduleDay2 } from "@/data/schedule"
import { Calendar } from "lucide-react"

export function Schedule() {
  return (
    <section id="schedule" className="w-full py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 text-(--color-primary) mb-4">
            <Calendar className="w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">행사 일정표</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Day 1 Timeline */}
          <div className="relative">
            <h3 className="text-2xl font-bold mb-8 text-center text-(--color-primary)">1일차 (금)</h3>
            <div className="absolute left-4 md:left-8 top-16 bottom-0 w-0.5 bg-slate-200"></div>
            <div className="space-y-8">
              {scheduleDay1.map((item, idx) => (
                <div key={idx} className="relative pl-12 md:pl-16">
                  <div className="absolute left-[11px] md:left-[27px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-(--color-primary) z-10 shadow-sm"></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-(--color-primary) mb-1">{item.time}</span>
                    <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                    {item.location && <span className="text-sm text-slate-500 mt-1">장소: {item.location}</span>}
                    {item.description && <p className="text-sm text-slate-600 mt-2">{item.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Day 2 Timeline */}
          <div className="relative mt-12 md:mt-0">
            <h3 className="text-2xl font-bold mb-8 text-center text-sky-600">2일차 (토)</h3>
            <div className="absolute left-4 md:left-8 top-16 bottom-0 w-0.5 bg-slate-200"></div>
            <div className="space-y-8">
              {scheduleDay2.map((item, idx) => (
                <div key={idx} className="relative pl-12 md:pl-16">
                  <div className="absolute left-[11px] md:left-[27px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-sky-600 z-10 shadow-sm"></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-sky-600 mb-1">{item.time}</span>
                    <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                    {item.location && <span className="text-sm text-slate-500 mt-1">장소: {item.location}</span>}
                    {item.description && <p className="text-sm text-slate-600 mt-2">{item.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
