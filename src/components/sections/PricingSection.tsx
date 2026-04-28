import SectionShell from "@/components/sections/SectionShell"
import { pricing } from "@/utils/marketingContent"

export default function PricingSection() {
  return (
    <SectionShell
      id="pricing"
      title="定价方案"
      subtitle="公开报价与赠送政策集中展示，减少沟通成本。"
    >
      <div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white">
        <table className="min-w-[980px] w-full border-collapse text-left text-sm">
          <thead className="bg-zinc-100 text-zinc-900">
            <tr>
              <th className="w-[260px] px-5 py-4 font-semibold">项目</th>
              <th className="px-5 py-4 font-semibold">介绍</th>
              <th className="w-[120px] px-5 py-4 font-semibold">售价</th>
              <th className="w-[170px] px-5 py-4 font-semibold">增购单价</th>
              <th className="w-[360px] px-5 py-4 font-semibold">QingClaw盒子</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-zinc-200">
              <td className="px-5 py-4 font-semibold text-zinc-900">{pricing.item}</td>
              <td className="px-5 py-4 text-zinc-700">{pricing.intro}</td>
              <td className="px-5 py-4 text-zinc-700">{pricing.price}</td>
              <td className="px-5 py-4 text-zinc-700">{pricing.addOnUnitPrice}</td>
              <td className="px-5 py-4 text-zinc-900">
                <ol className="list-decimal space-y-1 pl-5">
                  {pricing.newPolicies.map((p) => (
                    <li key={p} className="leading-6">
                      {p}
                    </li>
                  ))}
                </ol>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </SectionShell>
  )
}
