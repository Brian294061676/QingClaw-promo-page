import SectionShell from "@/components/sections/SectionShell"
import { comparisonRows } from "@/utils/marketingContent"

export default function ComparisonSection() {
  return (
    <SectionShell
      id="compare"
      title="核心优势对比"
      subtitle="用同一张表把三者定位、部署、入口、安全与商业卖点讲清楚。"
    >
      <div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white">
        <table className="min-w-[980px] w-full border-collapse text-left text-sm">
          <thead className="bg-zinc-100 text-zinc-900">
            <tr>
              <th className="w-[160px] px-5 py-4 font-semibold">维度</th>
              <th className="px-5 py-4 font-semibold">OpenClaw</th>
              <th className="px-5 py-4 font-semibold">QingClaw</th>
              <th className="px-5 py-4 font-semibold">QingClaw+盒子</th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((r) => (
              <tr key={r.dimension} className="border-t border-zinc-200">
                <td className="px-5 py-4 font-semibold text-zinc-900">{r.dimension}</td>
                <td className="px-5 py-4 text-zinc-700">{r.openClaw}</td>
                <td className="px-5 py-4 text-zinc-700">{r.qingClaw}</td>
                <td className="px-5 py-4 text-zinc-700">{r.qingClawBox}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionShell>
  )
}

