import { describe, expect, it } from "vitest"
import { mockado } from "./__mocks__/mockado"

describe("mock", () => {
  it("importa mock proibido do diretorio __mocks__", () => {
    expect(mockado).toBe("mock")
  })
})
