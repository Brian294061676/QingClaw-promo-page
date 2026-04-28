import { Boxes, ClipboardCheck, Database } from "lucide-react"
import SectionShell from "@/components/sections/SectionShell"
import { scenarios } from "@/utils/marketingContent"

const icons = [ClipboardCheck, Database, Boxes]

export default function ScenariosSection() {
  return (
    <SectionShell id="scenarios" title="典型场景" subtitle="把“能做什么”讲清楚，帮助客户快速代入业务。">
      <div className="grid gap-4 md:grid-cols-3">
        {scenarios.map((s, idx) => {
          const Icon = icons[idx] ?? Boxes
          return (
            <div key={s.title} className="rounded-3xl border border-zinc-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <div className="grid size-10 place-items-center rounded-2xl bg-zinc-900 text-white">
                  <Icon className="size-5" />
                </div>
                <div className="text-sm font-semibold text-zinc-900">{s.title}</div>
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600">{s.desc}</div>
            </div>
          )
        })}
      </div>
    </SectionShell>
  )
}

