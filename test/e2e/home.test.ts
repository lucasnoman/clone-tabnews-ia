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

function conteudoDoElemento(body: string, id: string): string | null {
  const match = body.match(
    new RegExp(`<[^>]+\\bid="${id}"[^>]*>([\\s\\S]*?)<\\/[^>]+>`),
  )
  return match ? match[1].trim() : null
}

describe("home", () => {
  it("retorna 200 e mostra 'Em Construção'", async () => {
    const { statusCode, body } = await request("/")
    expect(statusCode).toBe(200)
    expect(conteudoDoElemento(body, "page-title")).toContain("Em Construção")
  })

  it("retorna 404 para endereço que não existe", async () => {
    const { statusCode } = await request("/endereco-que-nao-existe")
    expect(statusCode).toBe(404)
  })
})
