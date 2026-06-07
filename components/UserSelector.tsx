'use client'
import { useState, useEffect } from 'react'
import { getUsuario, setUsuario } from '@/lib/usuario'
import type { Usuario } from '@/lib/types'

interface Props {
  onChange: (u: Usuario) => void
}

export default function UserSelector({ onChange }: Props) {
  const [usuario, setU] = useState<Usuario>(null)

  useEffect(() => {
    const u = getUsuario()
    setU(u)
    onChange(u)
  }, [onChange])

  function seleccionar(u: Usuario) {
    setUsuario(u)
    setU(u)
    onChange(u)
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-500">Soy:</span>
      <button
        onClick={() => seleccionar('andrea')}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
          usuario === 'andrea'
            ? 'bg-violet-600 text-white shadow'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        Andrea
      </button>
      <button
        onClick={() => seleccionar('esposo')}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
          usuario === 'esposo'
            ? 'bg-indigo-600 text-white shadow'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        Esposo
      </button>
    </div>
  )
}
