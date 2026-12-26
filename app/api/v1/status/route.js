import { Pool } from "pg"

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    `postgres://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSWORD}@${process.env.POSTGRES_HOST ?? "localhost"}:${Number(process.env.POSTGRES_PORT) ?? 5432}/${process.env.POSTGRES_DB}`,
  ssl: Boolean(process.env.DATABASE_URL)
    ? { rejectUnauthorized: false }
    : false,
})

export async function GET() {
  const [versao, maxConexoes, conexoesAbertas] = await Promise.all([
    pool.query("SHOW server_version"),
    pool.query("SHOW max_connections"),
    pool.query("SELECT count(*) AS conexoes_abertas FROM pg_stat_activity"),
  ])

  return Response.json({
    dataHora: new Date().toISOString(),
    banco: {
      versao: versao.rows[0].server_version,
      maxConexoes: Number(maxConexoes.rows[0].max_connections),
      conexoesAbertas: Number(conexoesAbertas.rows[0].conexoes_abertas),
    },
  })
}
