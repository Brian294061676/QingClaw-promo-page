import { Mail, Phone } from "lucide-react"
import SectionShell from "@/components/sections/SectionShell"

export default function ContactSection() {
  return (
    <SectionShell
      id="contact"
      title="联系与咨询"
      subtitle="把“账号数量/网络环境/是否需要本地化模型”发我，我可以帮你快速评估并给出报价建议。"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6">
          <div className="text-sm font-semibold text-zinc-900">推荐你准备的信息</div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-600">
            <li>计划购买的客户端账号数量</li>
            <li>是否需要内网部署、IP访问与运维对接</li>
            <li>是否有本地算力一体机（需要大模型本地化）</li>
            <li>重点业务场景：数据查询 / 流程审批 / SOP 问答</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6">
          <div className="text-sm font-semibold text-zinc-900">联系方式（可替换为你的真实信息）</div>
          <div className="mt-4 space-y-3 text-sm text-zinc-700">
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-zinc-500" />
              <a className="underline-offset-4 hover:underline" href="tel:4000000000">
                400-000-0000
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="size-4 text-zinc-500" />
              <a className="underline-offset-4 hover:underline" href="mailto:sales@qingflow.com">
                sales@qingflow.com
              </a>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-zinc-50 p-4 text-xs leading-5 text-zinc-600">
            你也可以把这块替换为“表单留资”或“微信二维码”。如果要接入轻流表单/数据表，我可以继续帮你做表单与埋点。
          </div>
        </div>
      </div>
    </SectionShell>
  )
}

