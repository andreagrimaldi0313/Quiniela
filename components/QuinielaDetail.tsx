'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { agregarVaticinioEsposo, guardarPremio } from '@/lib/supabase'
import { getUsuario } from '@/lib/usuario'
import type { Quiniela } from '@/lib/types'

export default function QuinielaDetail({ quiniela: q }: { quiniela: Quiniela }) {
  const router = useRouter()
  const [usuario, setUsuario] = useState<string | null>(null)
  const [vatEsposo, setVatEsposo] = useState('')
  const [premio, setPremio] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setUsuario(getUsuario())
  }, [])

  async function submitVaticinioEsposo(e: React.FormEvent) {
    e.preventDefault()
    if (!vatEsposo.trim()) return
    setGuardando(true)
    setError('')
    try {
      await agregarVaticinioEsposo(q.id, vatEsposo.trim())
      router.refresh()
    } catch {
      setError('No se pudo guardar. Intenta de nuevo.')
      setGuardando(false)
    }
  }

  async function submitPremio(e: React.FormEvent) {
    e.preventDefault()
    if (!premio.trim()) return
    setGuardando(true)
    setError('')
    try {
      await guardarPremio(q.id, premio.trim())
      router.refresh()
    } catch {
      setError('No se pudo guardar. Intenta de nuevo.')
      setGuardando(false)
    }
  }

  const fecha = new Date(q.created_at).toLocaleDateString('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="flex flex-col gap-5">
      <p className="text-xs text-gray-400 capitalize">{fecha}</p>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-violet-50 border border-violet-100 rounded-2xl p-4">
          <p className="text-xs font-semibold text-violet-500 mb-2">💜 Andrea</p>
          <p className="text-violet-900 font-bold text-base">{q.vaticinio_andrea}</p>
        </div>

        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
          <p className="text-xs font-semibold text-indigo-500 mb-2">💙 Esposo</p>
          {q.vaticinio_esposo ? (
            <p className="text-indigo-900 font-bold text-base">{q.vaticinio_esposo}</p>
          ) : (
            <p className="text-indigo-300 italic text-sm">Pendiente…</p>
          )}
        </div>
      </div>

      {q.premio && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <p className="text-xs font-semibold text-amber-500 mb-1">🏆 Premio</p>
          <p className="text-amber-900 font-bold text-base">{q.premio}</p>
        </div>
      )}

      {q.locked && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-center">
          <p className="text-2xl mb-1">🔒</p>
          <p className="text-gray-600 text-sm font-medium">Esta quiniela está guardada y no se puede cambiar.</p>
        </div>
      )}

      {!q.locked && !q.vaticinio_esposo && usuario === 'esposo' && (
        <form onSubmit={submitVaticinioEsposo} className="flex flex-col gap-3">
          <div className="bg-white rounded-2xl p-5 border border-indigo-100 shadow-sm">
            <label className="block text-sm font-semibold text-indigo-700 mb-2">
              💙 Tu vaticinio (Esposo)
            </label>
            <input
              type="text"
              value={vatEsposo}
              onChange={(e) => setVatEsposo(e.target.value)}
              placeholder="Ej: Empate 1-1"
              className="w-full border border-indigo-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              required
              autoFocus
            />
          </div>
          {error && <p className="text-red-600 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={guardando || !vatEsposo.trim()}
            className="bg-indigo-600 text-white font-semibold py-3.5 rounded-2xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {guardando ? 'Guardando…' : 'Guardar vaticinio'}
          </button>
        </form>
      )}

      {!q.locked && !q.vaticinio_esposo && usuario !== 'esposo' && (
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-center">
          <p className="text-blue-600 text-sm">
            Esperando que el esposo ingrese su vaticinio.
          </p>
        </div>
      )}

      {!q.locked && q.vaticinio_esposo && !q.premio && (
        <form onSubmit={submitPremio} className="flex flex-col gap-3">
          <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
            <label className="block text-sm font-semibold text-amber-700 mb-2">
              🏆 Premio para quien gane
            </label>
            <input
              type="text"
              value={premio}
              onChange={(e) => setPremio(e.target.value)}
              placeholder="Ej: Elige la película del viernes"
              className="w-full border border-amber-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
              required
            />
          </div>
          {error && <p className="text-red-600 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={guardando || !premio.trim()}
            className="bg-amber-500 text-white font-semibold py-3.5 rounded-2xl hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {guardando ? 'Guardando…' : '🔒 Guardar y bloquear'}
          </button>
          <p className="text-xs text-gray-400 text-center">
            Una vez guardado, no se podrá cambiar nada.
          </p>
        </form>
      )}
    </div>
  )
}
