import type { Usuario } from './types'

const KEY = 'quiniela_usuario'

export function getUsuario(): Usuario {
  if (typeof window === 'undefined') return null
  return (localStorage.getItem(KEY) as Usuario) ?? null
}

export function setUsuario(u: Usuario): void {
  if (u) localStorage.setItem(KEY, u)
  else localStorage.removeItem(KEY)
}
