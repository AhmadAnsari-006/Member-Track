// Single source of truth for brand assets/text. See BRANDING.md.
//
// RULES (do not break):
// - Use the logo files exactly as provided. Never redraw, recolor, stretch,
//   crop into the artwork, or add effects to them. Only CSS size/placement
//   around the file is allowed (object-contain, padding, background plate).
// - The Chronicles logo is the permanent HOME button, now on the RIGHT side
//   of the header (full header height, glitter on click), on every
//   authenticated app route. It must NOT appear on /login (or the forced
//   /change-password screen, which sits before /home in the auth flow).
// - Header layout: Username + Role on the LEFT, title/tagline in the
//   centre, Chronicles home logo on the RIGHT. Logout lives at the bottom
//   of the sidebar navigation (last item), not in the header.
// - The current Chronicles file (chronicles_logo.png) has a TRANSPARENT
//   background, so it sits directly on the navy theme. The AIESEC logo
//   file has a white background, so where it is still used (login /
//   change-password screens) it stays on a light plate. Never try to
//   "remove" a background from either file.
export const BRAND = {
  appName: 'Chronicles: Infinity',
  org: 'AIESEC in Bhopal',
  department: 'iGV',
  // Tagline of iGV, AIESEC in Bhopal.
  tagline: 'That feeling of belongingness',
  homePath: '/home',
  chroniclesLogo: '/images/chronicles_logo.png',
  chroniclesLogoWidth: 5250,
  chroniclesLogoHeight: 2950,
  aiesecLogo: '/images/AIESEC-logo.jpeg',
  aiesecLogoWidth: 916,
  aiesecLogoHeight: 180,
} as const
