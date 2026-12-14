import { Pool } from "pg"

const pool = new Pool({
  host: process.env.POSTGRES_HOST || "localhost",
  port: Number(process.env.POSTGRES_PORT) || 5432,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
})

export async function GET() {
  const [maxConexoes, conexoesAbertas] = await Promise.all([
    pool.query("SHOW max_connections"),
    pool.query("SELECT count(*) AS conexoes_abertas FROM pg_stat_activity"),
  ])

  return Response.json({
    dataHora: new Date().toISOString(),
    banco: {
      // Versão errada de propósito para validar os checks do PR.
      versao: "0.0.0",
      maxConexoes: Number(maxConexoes.rows[0].max_connections),
      conexoesAbertas: Number(conexoesAbertas.rows[0].conexoes_abertas),
    },
  })
}
