import { shuttleInfo } from "@/data/shuttle"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bus, Clock, MapPin, Phone } from "lucide-react"

export function ShuttleInfo() {
  return (
    <section id="shuttle" className="w-full py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 text-(--color-primary) mb-4">
            <Bus className="w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">셔틀버스 운행 안내</h2>
          <p className="text-slate-600 max-w-2xl">{shuttleInfo.notice}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Day 1 */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
              <span className="bg-(--color-primary) text-white text-sm px-2 py-1 rounded">1일차</span> 
              4월 24일(금) 행사장 입소
            </h3>
            
            <div className="grid gap-4">
              {shuttleInfo.day1.map((shuttle, idx) => (
                <Card key={idx} className={`overflow-hidden border-l-4 ${shuttle.highlight ? 'border-l-(--color-primary) shadow-md' : 'border-l-slate-300'}`}>
                  <CardHeader className={`${shuttle.highlight ? 'bg-teal-50/50' : ''} pb-4`}>
                    <CardTitle className="text-lg flex justify-between items-center">
                      <span>{shuttle.route}</span>
                      {shuttle.highlight && <span className="text-xs bg-(--color-primary)/10 text-(--color-primary) px-2 py-1 rounded-full whitespace-nowrap">집중 운행</span>}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <div>
                        <span className="font-medium text-slate-900">운행 시간:</span> <span className="text-slate-600">{shuttle.time}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Bus className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <div>
                        <span className="font-medium text-slate-900">차량 번호:</span> <span className="text-slate-600">{shuttle.busNumber}</span>
                      </div>
                    </div>
                    {shuttle.contact && (
                      <div className="flex items-start gap-3">
                        <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                        <div>
                          <span className="font-medium text-slate-900">연락처:</span> <span className="text-slate-600">{shuttle.contact}</span>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-(--color-primary) mt-0.5 shrink-0" />
                      <div>
                        <span className="font-medium text-slate-900">대기 장소:</span> <span className="text-slate-600">{shuttle.location}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Day 2 */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
              <span className="bg-sky-600 text-white text-sm px-2 py-1 rounded">2일차</span> 
              4월 25일(토) 행사장 퇴소
            </h3>
            
            <div className="grid gap-4">
              {shuttleInfo.day2.map((shuttle, idx) => (
                <Card key={idx} className="overflow-hidden border-l-4 border-l-sky-600">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg">{shuttle.route}</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <div>
                        <span className="font-medium text-slate-900">출발 시간:</span> <span className="text-slate-600">{shuttle.time}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Bus className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <div>
                        <span className="font-medium text-slate-900">차량 번호:</span> <span className="text-slate-600">{shuttle.busNumber}</span>
                      </div>
                    </div>
                    {shuttle.contact && (
                      <div className="flex items-start gap-3">
                        <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                        <div>
                          <span className="font-medium text-slate-900">연락처:</span> <span className="text-slate-600">{shuttle.contact}</span>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
                      <div>
                        <span className="font-medium text-slate-900">대기 장소:</span> <span className="text-slate-600">{shuttle.location}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
