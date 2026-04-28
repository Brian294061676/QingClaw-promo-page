import { useEffect, useMemo, useState } from "react"

export function useScrollSpy(ids: string[], topOffsetPx: number) {
  const [activeId, setActiveId] = useState(ids[0] ?? "")

  const idSet = useMemo(() => new Set(ids), [ids])

  useEffect(() => {
    if (ids.length === 0) return

    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    if (els.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))

        const best = visible[0]
        const id = best?.target instanceof HTMLElement ? best.target.id : ""
        if (id && idSet.has(id)) setActiveId(id)
      },
      {
        root: null,
        rootMargin: `-${topOffsetPx}px 0px -60% 0px`,
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids, idSet, topOffsetPx])

  return activeId
}

