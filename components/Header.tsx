'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { getUsuario, setUsuario } from '@/lib/usuario'
import type { Usuario } from '@/lib/types'

export default function Header() {
  const [usuario, setU] = useState<Usuario>(null)

  useEffect(() => {
    setU(getUsuario())
  }, [])

  const seleccionar = useCallback((u: Usuario) => {
    setUsuario(u)
    setU(u)
  }, [])

  return (
    <header className="py-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <Link href="/" className="text-2xl font-bold text-violet-700">
          🏆 Quinielas
        </Link>
        {usuario === 'andrea' && (
          <Link
            href="/nueva"
            className="bg-violet-600 text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-violet-700 transition-colors"
          >
            + Nueva
          </Link>
        )}
      </div>

      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <p className="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wide">
          ¿Quién eres?
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => seleccionar('andrea')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              usuario === 'andrea'
                ? 'bg-violet-600 text-white shadow-md'
                : 'bg-gray-50 text-gray-500 hover:bg-violet-50 hover:text-violet-600'
            }`}
          >
            💜 Andrea
          </button>
          <button
            onClick={() => seleccionar('esposo')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              usuario === 'esposo'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-50 text-gray-500 hover:bg-indigo-50 hover:text-indigo-600'
            }`}
          >
            💙 Esposo
          </button>
        </div>
        {!usuario && (
          <p className="text-xs text-amber-600 mt-2 text-center">
            Selecciona quién eres para continuar
          </p>
        )}
      </div>
    </header>
  )
}
