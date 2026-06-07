import { createClient } from '@supabase/supabase-js'
import type { Quiniela } from './types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function getQuinielas(): Promise<Quiniela[]> {
  const { data, error } = await supabase
    .from('quinielas')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getQuiniela(id: string): Promise<Quiniela | null> {
  const { data, error } = await supabase
    .from('quinielas')
    .select('*')
    .eq('id', id)
    .single()
  if (error) return null
  return data
}

export async function crearQuiniela(partido: string, vatAndrea: string): Promise<Quiniela> {
  const { data, error } = await supabase
    .from('quinielas')
    .insert({ partido, vaticinio_andrea: vatAndrea })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function agregarVaticinioEsposo(id: string, vaticinio: string): Promise<void> {
  const { error } = await supabase
    .from('quinielas')
    .update({ vaticinio_esposo: vaticinio })
    .eq('id', id)
    .eq('locked', false)
  if (error) throw error
}

export async function guardarPremio(id: string, premio: string): Promise<void> {
  const { error } = await supabase
    .from('quinielas')
    .update({ premio, locked: true })
    .eq('id', id)
    .eq('locked', false)
  if (error) throw error
}
