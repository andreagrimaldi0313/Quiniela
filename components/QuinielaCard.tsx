import Link from 'next/link'
import type { Quiniela } from '@/lib/types'

function estado(q: Quiniela) {
  if (q.locked) return { label: 'Guardada 🔒', color: 'bg-gray-100 text-gray-500' }
  if (q.vaticinio_esposo) return { label: 'Falta el premio', color: 'bg-yellow-100 text-yellow-700' }
  return { label: 'Falta vaticinio del esposo', color: 'bg-blue-100 text-blue-700' }
}

export default function QuinielaCard({ q }: { q: Quiniela }) {
  const e = estado(q)
  const fecha = new Date(q.created_at).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <Link href={`/quiniela/${q.id}`}>
      <div className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex justify-between items-start mb-3">
          <h2 className="font-semibold text-gray-800 text-lg leading-tight">{q.partido}</h2>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${e.color}`}>
            {e.label}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-violet-50 rounded-xl p-3">
            <p className="text-xs text-violet-400 font-medium mb-1">Andrea</p>
            <p className="text-violet-800 font-semibold">
              {q.vaticinio_andrea ?? <span className="italic text-violet-400">—</span>}
            </p>
          </div>
          <div className="bg-indigo-50 rounded-xl p-3">
            <p className="text-xs text-indigo-400 font-medium mb-1">Esposo</p>
            <p className="text-indigo-800 font-semibold">
              {q.vaticinio_esposo ?? <span className="italic text-indigo-400">Pendiente…</span>}
            </p>
          </div>
        </div>
        {q.premio && (
          <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm">
            <span className="text-xs text-amber-500 font-medium">Premio 🏆 </span>
            <span className="text-amber-800 font-semibold">{q.premio}</span>
          </div>
        )}
        <p className="text-xs text-gray-400 mt-3">{fecha}</p>
      </div>
    </Link>
  )
}
