import { describe, expect, it } from "vitest"

describe("expect nao executado", () => {
  it("contem um expect que nunca e executado", () => {
    if (false) {
      expect(true).toBe(true)
    }
  })
})
