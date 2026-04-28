import { Shield, Wifi, Wrench } from "lucide-react"
import SectionShell from "@/components/sections/SectionShell"

const items = [
  {
    title: "内网访问",
    desc: "通过内网IP访问，适配企业网络与运维习惯。",
    icon: Wifi,
  },
  {
    title: "权限体系内运行",
    desc: "沿用轻流权限体系，最小权限原则更易落地。",
    icon: Shield,
  },
  {
    title: "可选本地化",
    desc: "如有本地算力一体机，还可将大模型也本地化。",
    icon: Wrench,
  },
]

export default function SecuritySection() {
  return (
    <SectionShell id="security" title="安全与部署" subtitle="独立盒子数据隔离，长期在线更稳。">
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="rounded-3xl border border-zinc-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <div className="grid size-10 place-items-center rounded-2xl bg-zinc-900 text-white">
                <it.icon className="size-5" />
              </div>
              <div className="text-sm font-semibold text-zinc-900">{it.title}</div>
            </div>
            <div className="mt-3 text-sm leading-6 text-zinc-600">{it.desc}</div>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}

