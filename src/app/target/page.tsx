import { requireSession } from '@/lib/guards'

export default async function TargetPage() {
  await requireSession()
  
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-4">Target</h1>
      <p className="text-gray-300">Coming soon</p>
    </div>
  )
}
