import { requireSession } from '@/lib/guards'

export default async function DepartmentPage() {
  await requireSession()

  return (
    <div className="mx-auto w-full max-w-3xl">
      <section className="skeuo-panel p-8 text-center md:p-10">
        <h1 className="text-3xl font-bold text-white">Department</h1>
        <p className="mt-3 text-gray-300">Coming soon</p>
      </section>
    </div>
  )
}
