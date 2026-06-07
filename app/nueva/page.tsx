'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { crearQuiniela } from '@/lib/supabase'
import { getUsuario } from '@/lib/usuario'

export default function NuevaPage() {
  const router = useRouter()
  const [partido, setPartido] = useState('')
  const [vaticinio, setVaticinio] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')
  const [usuario, setUsuario] = useState<string | null>(null)

  useEffect(() => {
    setUsuario(getUsuario())
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!partido.trim() || !vaticinio.trim()) return
    setGuardando(true)
    setError('')
    try {
      const q = await crearQuiniela(partido.trim(), vaticinio.trim())
      router.push(`/quiniela/${q.id}`)
    } catch {
      setError('No se pudo guardar. Intenta de nuevo.')
      setGuardando(false)
    }
  }

  if (usuario !== 'andrea') {
    return (
      <main className="max-w-lg mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">🔒</p>
        <p className="text-lg font-semibold text-gray-700">
          Solo Andrea puede crear una quiniela.
        </p>
        <Link href="/" className="mt-6 inline-block text-violet-600 font-medium text-sm">
          ← Volver al inicio
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/" className="text-gray-400 hover:text-gray-600 transition-colors">
          ←
        </Link>
        <h1 className="text-xl font-bold text-violet-700">Nueva Quiniela</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Partido
          </label>
          <input
            type="text"
            value={partido}
            onChange={(e) => setPartido(e.target.value)}
            placeholder="Ej: México vs Argentina"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
            required
            autoFocus
          />
        </div>

        <div className="bg-violet-50 rounded-2xl p-5 border border-violet-100">
          <label className="block text-sm font-semibold text-violet-700 mb-2">
            💜 Tu vaticinio (Andrea)
          </label>
          <input
            type="text"
            value={vaticinio}
            onChange={(e) => setVaticinio(e.target.value)}
            placeholder="Ej: Gana México 2-1"
            className="w-full border border-violet-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
            required
          />
        </div>

        {error && (
          <p className="text-red-600 text-sm text-center">{error}</p>
        )}

        <button
          type="submit"
          disabled={guardando || !partido.trim() || !vaticinio.trim()}
          className="bg-violet-600 text-white font-semibold py-3.5 rounded-2xl hover:bg-violet-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {guardando ? 'Creando…' : 'Crear quiniela'}
        </button>
      </form>
    </main>
  )
}
