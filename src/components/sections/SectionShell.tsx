import { ReactNode } from "react"
import { cn } from "@/lib/utils"

export default function SectionShell({
  id,
  title,
  subtitle,
  children,
  className,
}: {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16", className)}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8">
          <div className="mb-3 h-1 w-12 rounded-full bg-brand-gradient" />
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">{title}</h2>
          {subtitle ? <p className="mt-2 max-w-3xl text-sm text-zinc-600 md:text-base">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </section>
  )
}
