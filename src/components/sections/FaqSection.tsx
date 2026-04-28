import SectionShell from "@/components/sections/SectionShell"
import { faq } from "@/utils/marketingContent"

export default function FaqSection() {
  return (
    <SectionShell id="faq" title="常见问题" subtitle="把客户最常问的三件事提前回答掉。">
      <div className="space-y-3">
        {faq.map((f) => (
          <details key={f.q} className="group rounded-3xl border border-zinc-200 bg-white p-5">
            <summary className="cursor-pointer list-none text-sm font-semibold text-zinc-900 outline-none">
              {f.q}
            </summary>
            <div className="mt-3 text-sm leading-6 text-zinc-600">{f.a}</div>
          </details>
        ))}
      </div>
    </SectionShell>
  )
}

