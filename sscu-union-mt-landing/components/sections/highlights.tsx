import { highlights } from "@/data/highlights"
import { Card, CardContent } from "@/components/ui/card"

export function Highlights() {
  return (
    <section id="highlights" className="w-full py-16 bg-white relative z-20 -mt-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <Card key={index} className="overflow-hidden border-none shadow-md hover:shadow-lg transition-shadow bg-white">
                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-(--color-primary)">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
