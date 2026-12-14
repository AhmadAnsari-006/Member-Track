import Image from 'next/image'
import { BRAND } from '@/lib/branding'

/**
 * The official AIESEC logo file, shown completely unedited on a light
 * nameplate (the source file has a white background). Control only the
 * width via `className` (e.g. "w-44"); the image keeps its own aspect
 * ratio and is never cropped, stretched or recolored.
 */
export function AiesecLogo({
  className = 'w-44',
  decorative = false,
}: {
  className?: string
  decorative?: boolean
}) {
  return (
    <span className={`logo-plate inline-flex items-center justify-center p-1.5 ${className}`}>
      <Image
        src={BRAND.aiesecLogo}
        alt={decorative ? '' : 'AIESEC'}
        aria-hidden={decorative || undefined}
        width={BRAND.aiesecLogoWidth}
        height={BRAND.aiesecLogoHeight}
        className="h-auto w-full object-contain"
      />
    </span>
  )
}
