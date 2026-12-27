import { describe, expect, it } from "vitest"

const variavelNaoUsada = "oi"

describe("variavel nao usada", () => {
  it("deve falhar no lint por variavel nao usada", () => {
    expect(true).toBe(true)
  })
})
