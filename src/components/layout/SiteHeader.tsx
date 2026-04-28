import { useState } from "react"
import { cn } from "@/lib/utils"
import { useScrollSpy } from "@/hooks/useScrollSpy"

const navItems = [
  { id: "hero", label: "产品概览" },
  { id: "compare", label: "优势对比" },
  { id: "security", label: "安全部署" },
  { id: "scenarios", label: "典型场景" },
  { id: "faq", label: "FAQ" },
  { id: "pricing", label: "定价方案" },
]

export default function SiteHeader() {
  const [logoError, setLogoError] = useState(false)
  const headerHeight = 72
  const active = useScrollSpy(
    navItems.map((i) => i.id),
    headerHeight + 8,
  )

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-4 px-4">
        <a href="#hero" className="flex items-center gap-2">
          {!logoError ? (
            <img
              src="/qingflow-logo.png"
              alt="轻流"
              className="h-7 w-auto"
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="text-sm font-semibold text-zinc-900">轻流</div>
          )}
        </a>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {navItems.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900",
                active === it.id && "bg-zinc-100 text-zinc-900",
              )}
            >
              {it.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
