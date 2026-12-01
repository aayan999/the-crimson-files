'use client'

import { motion } from 'framer-motion'
import { Fingerprint, Scale, ScrollText, UserRoundSearch } from 'lucide-react'
import Hero from '@/components/mystery/Hero'
import DossierFlip from '@/components/mystery/DossierFlip'
import EvidenceBoard from '@/components/mystery/EvidenceBoard'
import StampCTA from '@/components/mystery/StampCTA'

const STEPS = [
  {
    icon: ScrollText,
    title: '1. Receive your dossier',
    text: 'Each guest is assigned a character, a secret, and a reason to lie.',
  },
  {
    icon: Fingerprint,
    title: '2. Interrogate & investigate',
    text: 'Three acts of clues, alibis, and red herrings unfold between courses.',
  },
  {
    icon: Scale,
    title: '3. Cast your accusation',
    text: 'The table votes. Only one detective leaves with the truth — and the prize.',
  },
]

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#3a3226]/70 bg-[#0d0b08]/85 backdrop-blur-md">
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
          aria-label="Primary"
        >
          <a href="#top" className="flex items-center gap-2.5">
            <UserRoundSearch className="h-5 w-5 text-[#c23b2e]" aria-hidden />
            <span className="font-special text-lg tracking-wide text-[#efe4c8]">
              THE CRIMSON FILES
            </span>
          </a>
          <div className="flex items-center gap-4 font-courier text-[11px] uppercase tracking-[0.2em] sm:gap-7 sm:text-xs">
            <a href="#dossiers" className="text-[#9c8f6d] transition-colors hover:text-[#d8a25a]">
              Dossiers
            </a>
            <a href="#evidence" className="hidden text-[#9c8f6d] transition-colors hover:text-[#d8a25a] sm:inline">
              Evidence
            </a>
            <a
              href="#join"
              className="rounded-sm border border-[#a4161a] bg-[#a4161a]/15 px-3 py-1.5 text-[#e0b45c] transition-colors hover:bg-[#a4161a]/40 hover:text-[#f5ecd8]"
            >
              Book a Night
            </a>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <Hero />
        <DossierFlip />

        {/* Wanted-poster ticker strip */}
        <div className="relative overflow-hidden border-y border-[#3a3226] bg-[#16120d] py-4" aria-hidden>
          <div className="flex whitespace-nowrap">
            <motion.div
              className="flex shrink-0 items-center gap-10 pr-10 font-courier text-xs uppercase tracking-[0.35em] text-[#6b5d43]"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="flex items-center gap-10">
                  <span className={i % 2 ? 'text-[#a4161a]' : ''}>Wanted — alive, preferably talking</span>
                  <span>★</span>
                </span>
              ))}
            </motion.div>
            <div className="flex shrink-0 items-center gap-10 pr-10 font-courier text-xs uppercase tracking-[0.35em] text-[#6b5d43]">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="flex items-center gap-10">
                  <span>Wanted — alive, preferably talking</span>
                  <span>★</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <EvidenceBoard />

        {/* How the night unfolds */}
        <section className="relative py-20 sm:py-24" aria-label="How the night unfolds">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="mb-12 text-center font-special text-3xl text-[#efe4c8] sm:text-4xl">
              How the Night Unfolds
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="border border-[#3a3226] bg-[#16120d]/80 p-6 shadow-lg transition-colors hover:border-[#6b5d43]"
                >
                  <s.icon className="h-7 w-7 text-[#c23b2e]" aria-hidden />
                  <h3 className="mt-4 font-special text-xl text-[#efe4c8]">{s.title}</h3>
                  <p className="mt-2 font-courier text-sm leading-relaxed text-[#9c8f6d]">{s.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <StampCTA />
      </main>

      {/* Sticky footer */}
      <footer className="mt-auto border-t border-[#3a3226] bg-[#0a0805]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="font-special text-sm tracking-wide text-[#9c8f6d]">
            THE CRIMSON FILES <span className="text-[#a4161a]">· est. 1953</span>
          </p>
          <p className="font-courier text-[11px] uppercase tracking-[0.2em] text-[#6b5d43]">
            Confidential. Do not discuss the case with strangers.
          </p>
        </div>
      </footer>
    </div>
  )
}
