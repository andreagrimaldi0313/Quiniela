import { getQuiniela } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import QuinielaDetail from '@/components/QuinielaDetail'

export const dynamic = 'force-dynamic'

export default async function QuinielaPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const quiniela = await getQuiniela(id)

  if (!quiniela) notFound()

  return (
    <main className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/" className="text-gray-400 hover:text-gray-600 transition-colors text-lg">
          ←
        </Link>
        <h1 className="text-xl font-bold text-violet-700 leading-tight">
          {quiniela.partido}
        </h1>
      </div>
      <QuinielaDetail quiniela={quiniela} />
    </main>
  )
}
