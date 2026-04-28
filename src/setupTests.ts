import "@testing-library/jest-dom/vitest"

if (typeof (globalThis as any).IntersectionObserver === "undefined") {
  ;(globalThis as any).IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  }
}
