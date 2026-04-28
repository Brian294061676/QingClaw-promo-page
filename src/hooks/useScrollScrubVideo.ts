import { RefObject, useCallback, useEffect, useMemo, useRef, useState } from "react"

type Options = {
  containerRef: RefObject<HTMLElement>
  videoRef: RefObject<HTMLVideoElement>
  topOffsetPx: number
  smoothing?: number
}

function clamp01(n: number) {
  if (Number.isNaN(n)) return 0
  return Math.min(1, Math.max(0, n))
}

function isIOSLike() {
  const ua = navigator.userAgent || ""
  const iOS = /iP(hone|od|ad)/.test(ua)
  const iPadOS13Plus = navigator.platform === "MacIntel" && (navigator.maxTouchPoints ?? 0) > 1
  return iOS || iPadOS13Plus
}

export function useScrollScrubVideo({ containerRef, videoRef, topOffsetPx, smoothing = 0.14 }: Options) {
  const [duration, setDuration] = useState(0)
  const [unlocked, setUnlocked] = useState(false)
  const [canScrub, setCanScrub] = useState(false)

  const rafRef = useRef<number | null>(null)
  const loopRafRef = useRef<number | null>(null)
  const lastProgressRef = useRef<number | null>(null)
  const currentProgressRef = useRef(0)
  const targetProgressRef = useRef(0)
  const inViewRef = useRef(false)

  const prefersReducedMotion = useMemo(() => {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return
    if (!isIOSLike()) setUnlocked(true)
  }, [prefersReducedMotion])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.playsInline = true
    video.setAttribute("playsinline", "")
    video.setAttribute("webkit-playsinline", "")

    const onMeta = () => {
      const d = Number.isFinite(video.duration) ? video.duration : 0
      setDuration(d)
      if (d > 0) setCanScrub(true)
    }

    video.addEventListener("loadedmetadata", onMeta)
    video.addEventListener("durationchange", onMeta)
    return () => {
      video.removeEventListener("loadedmetadata", onMeta)
      video.removeEventListener("durationchange", onMeta)
    }
  }, [videoRef])

  const unlock = useCallback(async () => {
    const video = videoRef.current
    if (!video) return false
    if (prefersReducedMotion) return false

    try {
      video.muted = true
      video.playsInline = true
      const p = video.play()
      if (p && typeof (p as Promise<void>).then === "function") {
        await p
      }
      video.pause()
      setUnlocked(true)
      return true
    } catch {
      setUnlocked(false)
      return false
    }
  }, [prefersReducedMotion, videoRef])

  const computeProgress = useCallback(() => {
    const container = containerRef.current
    if (!container) return 0
    const rect = container.getBoundingClientRect()
    const startY = window.scrollY + rect.top - topOffsetPx
    const endY = window.scrollY + rect.bottom - window.innerHeight
    const range = Math.max(1, endY - startY)
    const y = window.scrollY
    return clamp01((y - startY) / range)
  }, [containerRef, topOffsetPx])

  const scrubTo = useCallback(
    (progress: number, immediate = false) => {
      const video = videoRef.current
      if (!video) return
      if (!unlocked || !canScrub || duration <= 0) return
      const next = clamp01(progress)
      const eased = immediate
        ? next
        : currentProgressRef.current + (next - currentProgressRef.current) * smoothing
      currentProgressRef.current = eased
      const target = eased * duration
      if (!Number.isFinite(target)) return

      const last = lastProgressRef.current
      if (last !== null && Math.abs(last - eased) < 0.00035) return

      lastProgressRef.current = eased
      video.currentTime = Math.min(duration, Math.max(0, target))
    },
    [canScrub, duration, smoothing, unlocked, videoRef],
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((e) => e.isIntersecting)
      },
      { threshold: [0, 0.05, 0.25] },
    )

    io.observe(container)
    return () => io.disconnect()
  }, [containerRef])

  useEffect(() => {
    if (prefersReducedMotion) return
    const tick = () => {
      loopRafRef.current = null
      if (!inViewRef.current) return
      const p = targetProgressRef.current
      scrubTo(p)
      if (Math.abs(currentProgressRef.current - p) > 0.00012) {
        loopRafRef.current = window.requestAnimationFrame(tick)
      }
    }

    const schedule = () => {
      if (loopRafRef.current !== null) return
      loopRafRef.current = window.requestAnimationFrame(tick)
    }

    const onScroll = () => {
      if (prefersReducedMotion) return
      if (!inViewRef.current) return
      if (rafRef.current !== null) return
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null
        const p = computeProgress()
        targetProgressRef.current = p
        schedule()
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      if (loopRafRef.current !== null) {
        window.cancelAnimationFrame(loopRafRef.current)
        loopRafRef.current = null
      }
    }
  }, [computeProgress, prefersReducedMotion, scrubTo])

  return {
    unlocked,
    unlock,
    prefersReducedMotion,
  }
}
