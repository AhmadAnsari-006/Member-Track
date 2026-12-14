import { InfinityTrailLoader } from '@/components/InfinityTrailLoader'

/** Shown while top-level pages (e.g. login) are loading. */
export default function Loading() {
  return (
    <div className="app-bg flex min-h-screen items-center justify-center">
      <InfinityTrailLoader />
    </div>
  )
}
