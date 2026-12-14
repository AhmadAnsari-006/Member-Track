# Branding — Chronicles: Infinity (AIESEC in Bhopal · iGV)

Tagline of iGV, AIESEC in Bhopal: **“That feeling of belongingness”**
(single source of truth: `src/lib/branding.ts` → `BRAND.tagline`)

## Logo files (use exactly as provided — never edit the artwork)

| File | Where it lives | Background | Display rule |
| --- | --- | --- | --- |
| Chronicles logo (current, with wolf/infinity motif) | `public/images/chronicles_logo.png` (5250×2950) | transparent | Sits directly on the navy theme — no plate. |
| AIESEC logo | `public/images/AIESEC-logo.jpeg` (916×180) | white | Still used **only** on login / change-password, always on the light nameplate (`.logo-plate`). Removed from header, sidebar and home hero. |

Never redraw, recolor, stretch, crop into the artwork, add borders/effects,
or “remove” a background. Only placement is allowed: wrapper size, padding,
`object-contain`, and the plate behind the file. To replace a logo, overwrite
the file in `public/images/` with the new original file and update the path
in `src/lib/branding.ts` if the filename changes.

## Header & sidebar layout

- **Header left:** Username + Role (initials avatar). On mobile, the menu
  button sits just before it.
- **Header centre:** app title + tagline.
- **Header right:** **Chronicles logo = permanent HOME button**
  (`src/components/layout/Header.tsx` → `HomeLogoButton.tsx`), flush with
  the right edge and stretching over the full header height, on **every
  authenticated route**: `/home`, `/stats`, `/target`, `/time-zone`,
  `/department`, `/calendar`, `/resource`, `/history`, `/admin/users`.
  It appears there because all those routes share `src/app/(app)/layout.tsx`.
- **Not on `/login`** (and not on the forced `/change-password` screen):
  those sit outside the `(app)` layout, before `/home` in the auth flow.
  Login/change-password show only the AIESEC nameplate.
- **Sidebar:** no logo/tagline block at the top anymore — navigation starts
  at the top with **Home** (above Time Zone), followed by the other tabs and
  **Settings** below History (`/setting`). ADMIN/HEAD also see Verify Users.
  Items use a staggered expanding animation (`.nav-item-enter` in
  `globals.css`) replayed on drawer open and on each route change, and
  **Logout is the last item** at the bottom of the sidebar — Logout is no
  longer in the header.
- **Chronicles logo (static):** home hero, in addition to the header
  home button.

## Home button behaviour

- Click → golden-glitter burst, then navigate to `/home`. It never logs out;
  **Logout is the last sidebar item** (the only place `logoutAction` is wired).
- Hover is intentionally plain: slight brightness lift only — no golden
  border, no scaling of the artwork.
- Size: the button keeps the source aspect ratio (`aspect-[5250/2950]`) and
  the full header height (`h-full`, header is `h-20 md:h-24 xl:h-28`), with
  `object-contain`, so the complete logo (text included) is always visible.

## Page loading

While any page loads, `src/app/(app)/loading.tsx` (and `src/app/loading.tsx`
for top-level pages) shows `InfinityTrailLoader`: a white infinity trail on
the navy theme — a bright dot looping a lemniscate with a fading trail.

## If the button ever disappears or logs you out — check in this order

1. Is the route inside `src/app/(app)/`? Routes outside it (e.g. a new
   top-level folder) get no header/sidebar. Put new app pages inside
   `(app)/` so they inherit the shell.
2. Never add a second Header/Sidebar layout inside a page folder
   (that was the old `/home` bug — it duplicated the shell). One shell
   only: `(app)/layout.tsx`.
3. Clicking home must call `router.push('/home')` only. If it lands on
   `/login`, the session expired or was destroyed — check that nothing on
   the click path calls `logoutAction`/`destroySession`, and that
   `requireSession()` in `(app)/layout.tsx` is the `lib/auth` session,
   not a missing module.

## Skeuomorphic UI

Design tokens live in `src/app/globals.css` (`.skeuo-panel`, `.skeuo-btn*`,
`.skeuo-input`, `.skeuo-nav-link`, `.skeuo-card`, `.logo-plate*`,
`.skeuo-header`, `.skeuo-sidebar`, `.app-bg`). Reuse them instead of
inventing new flat styles: raised controls have a light top bevel + dark
bottom edge + drop shadow; inputs/active nav are sunken (pressed) wells.
Page transitions are the `.page-enter` animation from `(app)/template.tsx`.
Keep `.page-enter` fill-mode as `backwards` (not `both`) — a leftover
transform on that wrapper traps `position: fixed` descendants, which
breaks admin modal centring.
