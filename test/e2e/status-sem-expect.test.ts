import { describe, it } from "vitest"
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

describe("status (sem expect)", () => {
  it("faz a requisição sem validar o resultado", async () => {
    await request("/api/v1/status")
  })
})
