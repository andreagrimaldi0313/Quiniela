'use server'
import { prisma } from './db'
import type { Quiniela } from './types'

function fmt(q: { created_at: Date } & Omit<Quiniela, 'created_at'>): Quiniela {
  return { ...q, created_at: q.created_at.toISOString() }
}

export async function crearQuiniela(partido: string, vatAndrea: string): Promise<Quiniela> {
  const row = await prisma.quiniela.create({
    data: { partido, vaticinio_andrea: vatAndrea },
  })
  return fmt(row)
}

export async function agregarVaticinioEsposo(id: string, vaticinio: string): Promise<void> {
  await prisma.quiniela.updateMany({
    where: { id, locked: false },
    data: { vaticinio_esposo: vaticinio },
  })
}

export async function guardarPremio(id: string, premio: string): Promise<void> {
  await prisma.quiniela.updateMany({
    where: { id, locked: false },
    data: { premio, locked: true },
  })
}
