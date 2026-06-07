import { prisma } from './db'
import type { Quiniela } from './types'

function fmt(q: { created_at: Date } & Omit<Quiniela, 'created_at'>): Quiniela {
  return { ...q, created_at: q.created_at.toISOString() }
}

export async function getQuinielas(): Promise<Quiniela[]> {
  const rows = await prisma.quiniela.findMany({ orderBy: { created_at: 'desc' } })
  return rows.map(fmt)
}

export async function getQuiniela(id: string): Promise<Quiniela | null> {
  const row = await prisma.quiniela.findUnique({ where: { id } })
  return row ? fmt(row) : null
}
