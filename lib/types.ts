export type Usuario = 'andrea' | 'esposo' | null

export type Quiniela = {
  id: string
  partido: string
  vaticinio_andrea: string | null
  vaticinio_esposo: string | null
  premio: string | null
  locked: boolean
  created_at: string
}

export type QuinielaEstado =
  | 'pendiente_esposo'   // Andrea creó, esposo aún no pone vaticinio
  | 'pendiente_premio'   // Ambos vaticinan, falta el premio
  | 'guardada'           // Premio guardado, bloqueada
