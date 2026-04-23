import { CheckCircle2, AlertTriangle } from "lucide-react"

export function Checklist() {
  const items = [
    "편안한 복장",
    "개인 세면도구 (수건 포함)",
    "설레는 마음!",
  ]

  const notices = [
    "진행 요원 안내 필수 준수",
    "야간 이동 시 안전 수칙 준수",
    "집합 시간 엄수",
    "개인 소지품 및 귀중품 관리 주의",
  ]

  return (
    <section className="w-full py-16 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* 준비물 */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-(--color-primary)">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">준비물</h3>
            </div>
            <ul className="space-y-4">
              {items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-(--color-primary) shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 유의사항 */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">유의사항</h3>
            </div>
            <ul className="space-y-4">
              {notices.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
