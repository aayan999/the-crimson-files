# The Crimson Files

A noir murder-mystery dinner-game booking site. One body. Six suspects. Zero alibis.

## Features

- **Flickering desk-lamp hero** — an SVG lamp casts a light cone that flickers with an irregular `steps(1)` keyframe animation and a fast filament-buzz cycle. Dust motes drift through the beam while a typewriter tagline types itself out.
- **Paper-flip dossier reveal** — six taped-up manila case folders that flip in 3D to lined-paper backs, each revealing a suspect's alibi, motive, and status stamp.
- **Red-string evidence board** — a corkboard with pinned polaroids of suspects and exhibits, connected by sagging red strings that draw themselves in on scroll. Hover any card to trace its conspiracy; everything unconnected dims.
- **Press-stamp "Join the Game" CTA** — a giant rubber stamp that slams down with a spring animation, leaves a "SUMMONS ISSUED" ink imprint on the paperwork, and plays a **procedurally synthesized** stamp-thunk + paper-rustle (Web Audio API — no audio files).
- **Working booking system** — Reservation Form 1953-C posts to a Prisma/SQLite-backed API, validates server-side, and returns a stamped confirmation code (`CASE-XXXXXX`).
- **Magnifying-glass cursor** — a custom SVG cursor site-wide, with an amber-glow variant over interactive elements.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS 4 + shadcn/ui (New York style) + Lucide icons
- Framer Motion for scroll/hover/press animations
- Prisma ORM with SQLite
- Web Audio API for procedural sound effects

## Getting Started

```bash
# install dependencies
bun install

# configure the database (SQLite — no server needed)
echo 'DATABASE_URL="file:./db/custom.db"' > .env
bunx prisma db push

# run the dev server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) — sound on, the bureau stamps loudly.

## Project Structure

```
src/
  app/
    page.tsx                  # single-page experience
    api/bookings/route.ts     # POST/GET booking endpoints
    globals.css               # noir theme, flicker/flip/stamp animations
  components/
    mystery/
      Hero.tsx                # flickering desk lamp
      DossierFlip.tsx         # paper-flip suspect dossiers
      EvidenceBoard.tsx       # red-string corkboard
      StampCTA.tsx            # press-stamp call to action
      BookingDialog.tsx       # reservation form
  lib/
    paper-sound.ts            # synthesized paper rustle / stamp thunk
    db.ts                     # Prisma client
```

## Confidential

EST. 1953 · Do not discuss the case with strangers.
