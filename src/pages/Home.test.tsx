import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import Home from "@/pages/Home"

describe("Home", () => {
  it("renders required table content", () => {
    render(<Home />)
    expect(screen.getByRole("heading", { name: "核心优势对比" })).toBeInTheDocument()
    expect(screen.getByText("部署门槛")).toBeInTheDocument()
    expect(screen.getByText("预装预配，插电联网即可启用")).toBeInTheDocument()

    expect(screen.getByRole("heading", { name: "定价方案" })).toBeInTheDocument()
    expect(screen.getByText("QingClaw 1个客户端账号1年授权")).toBeInTheDocument()
    expect(screen.getByText("400元")).toBeInTheDocument()
    expect(screen.getByText("QingClaw盒子")).toBeInTheDocument()
  })
})
