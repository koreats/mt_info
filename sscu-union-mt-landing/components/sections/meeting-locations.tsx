import { meetingLocations } from "@/data/meeting-locations"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Users } from "lucide-react"

export function MeetingLocations() {
  return (
    <section id="locations" className="w-full py-16 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 text-(--color-primary) mb-4">
            <MapPin className="w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">학과별 야간 모임 장소</h2>
          <p className="text-slate-600 max-w-2xl">
            1일차 공식 행사(장기자랑) 종료 후 안전에 유의하여 각 소속 학과의 모임 장소로 이동해 주시기 바랍니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {meetingLocations.map((item, idx) => (
            <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{item.department}</h3>
                  <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                    <Users className="w-3.5 h-3.5" />
                    {item.majors}
                  </p>
                </div>
                <div className="bg-teal-50 text-(--color-primary) px-4 py-2 rounded-lg font-medium text-center sm:text-right shrink-0">
                  {item.location}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
