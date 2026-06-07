import { getQuinielas } from '@/lib/supabase'
import QuinielaCard from '@/components/QuinielaCard'
import Header from '@/components/Header'

export const dynamic = 'force-dynamic'

export default async function Home() {
  let quinielas: Awaited<ReturnType<typeof getQuinielas>> = []
  let error = false

  try {
    quinielas = await getQuinielas()
  } catch {
    error = true
  }

  return (
    <main className="max-w-lg mx-auto px-4 pb-16">
      <Header />

      {error ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center text-red-700 text-sm">
          No se pudo conectar a la base de datos. Verifica la configuración de Supabase.
        </div>
      ) : quinielas.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">⚽</p>
          <p className="text-lg font-medium">No hay quinielas aún.</p>
          <p className="text-sm mt-1">¡Crea la primera como Andrea!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {quinielas.map((q) => (
            <QuinielaCard key={q.id} q={q} />
          ))}
        </div>
      )}
    </main>
  )
}
