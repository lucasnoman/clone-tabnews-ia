import { describe, expect, it } from "vitest"
import http from "node:http"

const BASE = "http://localhost:3000"

function request(path: string): Promise<{ statusCode: number; body: string }> {
  return new Promise((resolve, reject) => {
    http
      .get(`${BASE}${path}`, (res) => {
        let body = ""
        res.on("data", (chunk) => (body += chunk))
        res.on("end", () => resolve({ statusCode: res.statusCode ?? 0, body }))
      })
      .on("error", reject)
  })
}

describe("status", () => {
  it("retorna 200 com data/hora e status do banco de dados", async () => {
    const { statusCode, body } = await request("/api/v1/status")
    expect(statusCode).toBe(200)

    const json = JSON.parse(body)
    expect(json).toHaveProperty("dataHora")
    expect(json.banco).toHaveProperty("versao")
    expect(json.banco).toHaveProperty("maxConexoes")
    expect(json.banco).toHaveProperty("conexoesAbertas")
    expect(typeof json.banco.maxConexoes).toBe("number")
    expect(typeof json.banco.conexoesAbertas).toBe("number")
    expect(json.banco.conexoesAbertas).toBeGreaterThanOrEqual(1)
  })
})
