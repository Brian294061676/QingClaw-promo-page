import { ArrowRight, Sparkles } from "lucide-react"
import { sellingPoints } from "@/utils/marketingContent"

export default function HeroScrollVideo() {
  return (
    <section
      id="hero"
      className="relative scroll-mt-24 overflow-hidden border-b border-zinc-200"
    >
      <div aria-hidden className="hero-code-bg absolute inset-0" />
      <div aria-hidden className="hero-code-vignette absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 md:pb-16 md:pt-12">
        <div className="grid gap-10 md:grid-cols-[520px_1fr] md:items-start">
          <div className="max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-700">
              <Sparkles className="size-4" />
              让业务AI在内网里稳定在线
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-zinc-900 md:text-5xl">轻流小龙虾盒子</h1>
            <p className="text-sm leading-6 text-zinc-600 md:text-base">
              私有化硬件载体 + 轻流业务AI助手：预装预配、插电联网即可启用；支持 50 个 Skills，把盒子变成 7×24 小时在线的数字员工。
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              {sellingPoints.map((p) => (
                <div key={p.title} className="rounded-2xl border border-zinc-200 bg-white p-4">
                  <div className="text-sm font-semibold text-zinc-900">{p.title}</div>
                  <div className="mt-1 text-xs leading-5 text-zinc-600">{p.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-zinc-950 shadow-[0_12px_30px_rgba(120,200,255,0.25)] transition hover:brightness-95"
              >
                查看定价与赠送政策
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#compare"
                className="rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-300 hover:bg-white"
              >
                先看优势对比
              </a>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-10 rounded-[48px] bg-[radial-gradient(closest-side_at_30%_25%,rgba(59,130,246,0.24),transparent_70%),radial-gradient(closest-side_at_70%_70%,rgba(24,24,27,0.12),transparent_75%)] blur-2xl"
            />
            <div className="relative flex justify-center md:justify-end">
              <img
                src="/product.png"
                alt="产品图"
                className="product-glow block w-full max-w-[420px] select-none md:max-w-[460px]"
                decoding="async"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
