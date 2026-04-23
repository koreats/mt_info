import { talentShow } from "@/data/talent-show"
import { Music, Star, Mic2 } from "lucide-react"

export function TalentShow() {
  return (
    <section className="w-full py-16 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 text-(--color-primary) mb-4">
            <Mic2 className="w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">화합의 밤: 장기자랑 순서</h2>
          <p className="text-slate-600 max-w-2xl">
            1일차 저녁, 학우들의 숨겨진 끼와 재능을 확인하는 시간! (20:20 ~ 21:20)
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-slate-50 rounded-2xl p-4 md:p-8 border border-slate-200">
          <div className="space-y-4">
            {talentShow.map((item, idx) => (
              <div 
                key={idx} 
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:border-(--color-primary)/30 transition-colors"
              >
                <div className="flex items-center gap-4 sm:w-1/3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 font-bold flex items-center justify-center shrink-0">
                    {item.order}
                  </div>
                  <div className="font-medium text-slate-900">{item.department}</div>
                </div>
                
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pl-12 sm:pl-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{item.teamName}</span>
                    {item.isGuest && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        특별 게스트
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Music className="w-4 h-4 text-slate-400" />
                    {item.song}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-400 mt-6">* 현장 상황에 따라 순서 및 일정이 변동될 수 있습니다.</p>
        </div>
      </div>
    </section>
  )
}
