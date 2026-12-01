'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FolderOpen, Eye, RotateCcw } from 'lucide-react'
import { playFlipTick } from '@/lib/paper-sound'

interface Suspect {
  file: string
  codename: string
  name: string
  role: string
  note: string
  status: string
  initials: string
  tilt: string
}

const SUSPECTS: Suspect[] = [
  {
    file: 'FILE 01',
    codename: 'THE HOST',
    name: 'Victor Ashwood',
    role: 'Industrialist · Owner of Marrowbone Manor',
    note: 'Stands to inherit everything. Rewrote the will four days before the murder. Claims he was in the conservatory — the conservatory was locked.',
    status: 'PERSON OF INTEREST',
    initials: 'VA',
    tilt: '-rotate-1',
  },
  {
    file: 'FILE 02',
    codename: 'THE SONGSTRESS',
    name: 'Evelyn Hart',
    role: 'Cabaret Singer · Nightly performer',
    note: 'Sang until 11:40 PM. The victim died at 11:29. Her alibi has an eleven-minute gap, and her glove was found beneath the staircase.',
    status: 'WITNESS — UNVERIFIED',
    initials: 'EH',
    tilt: 'rotate-1',
  },
  {
    file: 'FILE 03',
    codename: 'THE PHYSICIAN',
    name: 'Dr. Julius Marrow',
    role: 'Resident Physician · Keeper of the medicine cabinet',
    note: 'Prescribed laudanum to the victim twice in one week. The second bottle was empty the night of the body. He says the patient had "a taste for it".',
    status: 'PERSON OF INTEREST',
    initials: 'JM',
    tilt: '-rotate-2',
  },
  {
    file: 'FILE 04',
    codename: 'THE COLONEL',
    name: 'Col. R. Fitzpayne',
    role: 'Retired · Quartermaster of the card room',
    note: 'Owed the victim £4,000 from a game of whist gone wrong. Was heard whispering "one last hand" outside the study door.',
    status: 'WANTED FOR QUESTIONING',
    initials: 'RF',
    tilt: 'rotate-2',
  },
  {
    file: 'FILE 05',
    codename: 'THE SPIRITUALIST',
    name: 'Madame Seraphine',
    role: 'Medium · Reads cards, and it seems, people',
    note: 'Told a parlour room the body would be found "in the study, cold as a slate" — two hours before it was discovered there.',
    status: 'PERSON OF INTEREST',
    initials: 'MS',
    tilt: '-rotate-1',
  },
  {
    file: 'FILE 06',
    codename: 'THE BUTLER',
    name: 'Mr. Graves',
    role: 'Butler · Found the body. Every night. Always.',
    note: 'Discovered the body at 11:55 PM while "polishing the corridor". The corridor, oddly, is on the far side of the house.',
    status: 'UNDER SURVEILLANCE',
    initials: 'MG',
    tilt: 'rotate-1',
  },
]

function Silhouette({ initials }: { initials: string }) {
  return (
    <div className="relative mx-auto h-24 w-20 overflow-hidden border border-[#5c4d36] bg-[#d9c69a] shadow-inner">
      {/* Vintage mugshot silhouette */}
      <svg viewBox="0 0 80 96" className="h-full w-full">
        <rect width="80" height="96" fill="#c9b584" />
        <rect y="70" width="80" height="26" fill="#a89264" />
        <circle cx="40" cy="38" r="17" fill="#2e2416" />
        <path d="M12 96 C14 68 30 60 40 60 C50 60 66 68 68 96 Z" fill="#2e2416" />
        <text
          x="40"
          y="46"
          textAnchor="middle"
          fontSize="13"
          fontFamily="monospace"
          fill="#e8dfc8"
          opacity="0.75"
        >
          {initials}
        </text>
      </svg>
      {/* Height markings like a police lineup */}
      <div className="absolute inset-y-0 left-1 w-px bg-[#5c4d36]/40" aria-hidden />
      <div className="absolute inset-y-0 right-1 w-px bg-[#5c4d36]/40" aria-hidden />
    </div>
  )
}

function DossierCard({ suspect, index }: { suspect: Suspect; index: number }) {
  const [flipped, setFlipped] = useState(false)

  const toggle = () => {
    setFlipped((f) => !f)
    playFlipTick()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.12 }}
      className="flip-scene h-[26rem]"
    >
      <button
        type="button"
        onClick={toggle}
        aria-pressed={flipped}
        aria-label={`Dossier ${suspect.file}: ${suspect.codename}. ${flipped ? 'Show cover' : 'Open dossier'}`}
        className={`relative block h-full w-full text-left ${flipped ? 'flipped' : ''}`}
      >
        <div className="flip-inner">
          {/* FRONT — classified folder cover */}
          <div className="flip-face paper-texture shadow-[0_14px_30px_rgba(0,0,0,0.55)]">
            <div className={`flex h-full flex-col p-5 ${suspect.tilt}`}>
              <div className="tape -left-4 -top-3 rotate-[-8deg]" aria-hidden />
              {/* Redacted header bar */}
              <div className="mb-3 flex items-center justify-between border-b-2 border-dashed border-[#5c4d36]/50 pb-2">
                <span className="font-courier text-xs font-bold tracking-[0.25em] text-[#5c4d36]">
                  {suspect.file}
                </span>
                <span className="font-courier text-[10px] uppercase tracking-widest text-[#8b6f3e]">
                  Crimson Files Dept.
                </span>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center gap-4">
                <Silhouette initials={suspect.initials} />
                <div className="text-center">
                  <p className="font-special text-2xl tracking-wide text-[#241d13]">
                    {suspect.codename}
                  </p>
                  <p className="mt-1 font-courier text-xs uppercase tracking-[0.2em] text-[#6b5d43]">
                    Identity withheld
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-courier text-[11px] uppercase tracking-widest text-[#a4161a]">
                  <Eye className="h-3.5 w-3.5" aria-hidden /> Open file
                </span>
                <span
                  className="-rotate-6 border-2 border-[#a4161a]/80 px-2 py-1 font-courier text-[10px] font-bold uppercase tracking-[0.2em] text-[#a4161a] opacity-80"
                  style={{ borderRadius: 3 }}
                >
                  Classified
                </span>
              </div>
            </div>
          </div>

          {/* BACK — dossier detail on lined paper */}
          <div className="flip-face flip-face-back paper-texture shadow-[0_14px_30px_rgba(0,0,0,0.55)]">
            <div
              className="flex h-full flex-col p-5"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(transparent, transparent 27px, rgba(92,77,54,0.18) 27px, rgba(92,77,54,0.18) 28px)',
              }}
            >
              <div className="mb-2 flex items-start justify-between gap-2 border-b-2 border-dashed border-[#5c4d36]/50 pb-2">
                <div>
                  <p className="font-special text-xl leading-tight text-[#241d13]">{suspect.name}</p>
                  <p className="mt-1 font-courier text-[11px] uppercase tracking-wider text-[#6b5d43]">
                    {suspect.role}
                  </p>
                </div>
                <span className="font-courier text-[10px] font-bold tracking-[0.25em] text-[#5c4d36]">
                  {suspect.file}
                </span>
              </div>

              <p className="mt-3 flex-1 font-courier text-[13px] leading-relaxed text-[#3d3423]">
                {suspect.note}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <span className="border border-[#a4161a]/70 bg-[#a4161a]/10 px-2 py-1 font-courier text-[10px] font-bold uppercase tracking-[0.18em] text-[#a4161a]">
                  {suspect.status}
                </span>
                <span className="inline-flex items-center gap-1.5 font-courier text-[11px] uppercase tracking-widest text-[#6b5d43]">
                  <RotateCcw className="h-3 w-3" aria-hidden /> Seal file
                </span>
              </div>
            </div>
          </div>
        </div>
      </button>
    </motion.div>
  )
}

export default function DossierFlip() {
  return (
    <section id="dossiers" className="relative overflow-hidden py-20 sm:py-28" aria-label="Suspect dossiers">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(58,45,25,0.35), transparent 60%)' }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 inline-flex items-center gap-2 font-courier text-xs uppercase tracking-[0.35em] text-[#a4161a]">
            <FolderOpen className="h-4 w-4" aria-hidden />
            Evidence Locker — Restricted
          </p>
          <h2 className="font-special text-4xl text-[#efe4c8] sm:text-5xl">The Six Suspects</h2>
          <p className="mx-auto mt-4 max-w-xl font-courier text-sm text-[#9c8f6d] sm:text-base">
            Tap a dossier to break the seal. Read carefully — one of these files hides a murderer.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {SUSPECTS.map((s, i) => (
            <DossierCard key={s.file} suspect={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
