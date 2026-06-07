// Crea las tablas automaticamente si existe la URL de la base de datos
import { execSync } from 'node:child_process'

const hasDb =
  process.env.POSTGRES_PRISMA_URL ||
  process.env.POSTGRES_URL_NON_POOLING ||
  process.env.DATABASE_URL

if (hasDb) {
  console.log('Aplicando esquema de base de datos...')
  execSync('npx prisma db push --skip-generate --accept-data-loss', { stdio: 'inherit' })
} else {
  console.log('Sin base de datos configurada — omitiendo schema push (conecta Neon Postgres en Vercel Storage)')
}
