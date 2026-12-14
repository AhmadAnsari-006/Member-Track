import { InfinityTrailLoader } from '@/components/InfinityTrailLoader'

/** Shown while any authenticated app page loads (the header/sidebar stay put). */
export default function Loading() {
  return <InfinityTrailLoader />
}
