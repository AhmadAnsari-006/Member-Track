import { requireSession } from '@/lib/guards'

export default async function HomePage() {
  await requireSession()

  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">AIESEC in Bhopal</h1>
      <h2 className="text-2xl text-gray-300">BAAPs</h2>
    </div>
  )
}