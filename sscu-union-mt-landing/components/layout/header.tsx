import Image from "next/image"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { eventMeta } from "@/data/event-meta"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image 
            src="/brand/sscu-logo.png" 
            alt="숭실사이버대학교 로고" 
            width={120} 
            height={36} 
            className="object-contain"
          />
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="#highlights" className="text-slate-600 hover:text-(--color-primary) transition-colors">안내</Link>
          <Link href="#schedule" className="text-slate-600 hover:text-(--color-primary) transition-colors">일정</Link>
          <Link href="#locations" className="text-slate-600 hover:text-(--color-primary) transition-colors">장소</Link>
          <Link href="#faq" className="text-slate-600 hover:text-(--color-primary) transition-colors">FAQ</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex bg-(--color-primary) text-(--color-primary-foreground) hover:bg-(--color-primary)/90 rounded-full">
            <Link href="#shuttle">셔틀 안내</Link>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">메뉴 열기</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
