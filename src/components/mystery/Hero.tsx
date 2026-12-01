'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, FileWarning } from 'lucide-react'

const TAGLINE = 'One body. Six suspects. Zero alibis.'

function useTypewriter(text: string, speed = 42, startDelay = 1100) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let i = 0
    let interval: ReturnType<typeof setInterval> | null = null
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1
        setCount(i)
        if (i >= text.length && interval) clearInterval(interval)
      }, speed)
    }, startDelay)
    return () => {
      clearTimeout(timeout)
      if (interval) clearInterval(interval)
    }
  }, [text, speed, startDelay])
  return text.slice(0, count)
}

// Deterministic dust motes (no Math.random at render — avoids hydration mismatch)
const DUST = [
  { left: '14%', delay: 0, dur: 7, size: 3 },
  { left: '18%', delay: 1.2, dur: 8.5, size: 2 },
  { left: '22%', delay: 2.4, dur: 6.5, size: 4 },
  { left: '26%', delay: 0.6, dur: 9, size: 2 },
  { left: '30%', delay: 3.1, dur: 7.5, size: 3 },
  { left: '34%', delay: 1.8, dur: 8, size: 2 },
  { left: '38%', delay: 4.2, dur: 6.8, size: 3 },
  { left: '42%', delay: 0.9, dur: 9.4, size: 2 },
  { left: '21%', delay: 5.0, dur: 7.2, size: 3 },
  { left: '28%', delay: 2.9, dur: 8.8, size: 4 },
  { left: '35%', delay: 5.6, dur: 6.2, size: 2 },
  { left: '24%', delay: 3.7, dur: 9.8, size: 2 },
]

export default function Hero() {
  const typed = useTypewriter(TAGLINE)

  return (
    <section
      id="top"
      className="grain-overlay relative flex min-h-screen flex-col overflow-hidden"
      aria-label="The Crimson Files — murder mystery nights"
    >
      {/* Ambient darkness + vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 30% 45%, rgba(70,52,26,0.55), transparent 65%), radial-gradient(ellipse at 50% 120%, rgba(42,31,18,0.6), transparent 60%)',
        }}
      />

      {/* Lamp light cone — flickers with the bulb */}
      <div
        className="lamp-glow-flicker absolute inset-0"
        aria-hidden
        style={{
          clipPath: 'polygon(17% 16%, 63% 20%, 86% 100%, 0% 100%)',
          background:
            'linear-gradient(168deg, rgba(255,199,102,0.32) 0%, rgba(255,199,102,0.16) 38%, rgba(255,199,102,0.05) 62%, transparent 82%)',
        }}
      />

      {/* Dust motes drifting in the light cone */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        {DUST.map((d, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#ffd98c]"
            style={{
              left: d.left,
              top: '20%',
              width: d.size,
              height: d.size,
              opacity: 0,
              animation: `dust-drift ${d.dur}s linear ${d.delay}s infinite`,
              boxShadow: '0 0 6px rgba(255,217,140,0.9)',
            }}
          />
        ))}
      </div>

      {/* The desk lamp */}
      <div className="absolute left-[2%] top-0 w-[210px] sm:w-[260px] md:left-[5%] md:w-[300px]" aria-hidden>
        <svg viewBox="0 0 260 210" className="h-auto w-full drop-shadow-[0_6px_18px_rgba(0,0,0,0.7)]">
          <defs>
            <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe4a8" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#ffc766" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ffc766" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8a744c" />
              <stop offset="100%" stopColor="#4a3c24" />
            </linearGradient>
            <linearGradient id="shadeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3d3527" />
              <stop offset="100%" stopColor="#191510" />
            </linearGradient>
          </defs>
          {/* Wall mount */}
          <rect x="0" y="8" width="30" height="16" rx="3" fill="#2c2418" />
          {/* Arms */}
          <path d="M14 14 L96 52" stroke="url(#brass)" strokeWidth="8" strokeLinecap="round" />
          <path d="M96 52 L158 104" stroke="url(#brass)" strokeWidth="7" strokeLinecap="round" />
          <circle cx="96" cy="52" r="7" fill="#5f4f33" />
          {/* Shade group aims down-right */}
          <g transform="rotate(36 158 104)">
            <path d="M140 100 L176 100 L198 156 L118 156 Z" fill="url(#shadeGrad)" stroke="#544732" strokeWidth="2" />
            <ellipse cx="158" cy="156" rx="40" ry="7" fill="#0c0a07" />
            {/* Bulb + glow */}
            <g className="lamp-glow-flicker">
              <circle cx="158" cy="158" r="58" fill="url(#bulbGlow)" />
              <circle cx="158" cy="152" r="13" fill="#ffe9b8" />
            </g>
          </g>
        </svg>
      </div>

      {/* Desk surface */}
      <div
        className="absolute bottom-0 left-0 h-20 w-full sm:h-24"
        aria-hidden
        style={{
          background: 'linear-gradient(to bottom, #33261594, #1c1409 55%, #0d0b08 100%)',
          borderTop: '1px solid rgba(255,199,102,0.14)',
          boxShadow: 'inset 0 18px 30px -18px rgba(0,0,0,0.9)',
        }}
      >
        {/* Scattered case papers on the desk */}
        <div className="paper-texture absolute bottom-4 left-[8%] h-12 w-20 -rotate-6 opacity-80 shadow-lg">
          <div className="mx-2 mt-2 space-y-1">
            <div className="h-[3px] w-4/5 bg-[#8b7b5c]/60" />
            <div className="h-[3px] w-3/5 bg-[#8b7b5c]/60" />
            <div className="ml-auto h-[3px] w-2/5 bg-[#a4161a]/70" />
          </div>
        </div>
        <div className="paper-texture absolute bottom-6 left-[26%] hidden h-14 w-24 rotate-3 opacity-70 shadow-lg sm:block">
          <div className="mx-2 mt-2 space-y-1">
            <div className="h-[3px] w-3/4 bg-[#8b7b5c]/60" />
            <div className="h-[3px] w-full bg-[#8b7b5c]/60" />
            <div className="h-[3px] w-1/2 bg-[#8b7b5c]/60" />
          </div>
        </div>
        {/* Cold coffee cup */}
        <div className="absolute bottom-5 right-[10%] hidden h-10 w-8 rotate-2 rounded-b-xl rounded-t-sm border-2 border-[#54402a] bg-[#1a130b] shadow-inner md:block">
          <div className="absolute inset-x-1 top-1 h-2 rounded-full bg-[#2e1f10]" />
          <div className="absolute -right-3 top-2 h-1 w-4 rounded bg-[#54402a]" />
        </div>
      </div>

      {/* Headline content, lit by the cone */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pb-28 pt-16 text-center md:items-start md:pl-[24%] md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center gap-3 rounded-sm border border-[#a4161a]/60 bg-[#a4161a]/10 px-4 py-2"
        >
          <FileWarning className="h-4 w-4 text-[#d44a3a]" aria-hidden />
          <span className="font-courier text-xs uppercase tracking-[0.3em] text-[#d8a25a]">
            Case No. 1953 — Confidential
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-special text-5xl leading-[1.05] text-[#efe4c8] sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ textShadow: '0 0 40px rgba(255,199,102,0.28), 0 4px 24px rgba(0,0,0,0.8)' }}
        >
          THE CRIMSON
          <br />
          <span className="text-[#c23b2e]">FILES</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-6 max-w-xl font-courier text-base text-[#c9b98f] sm:text-lg md:text-xl"
        >
          {typed}
          <span className="caret-blink ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-[#d8a25a]" aria-hidden />
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="mt-4 max-w-lg font-courier text-sm text-[#94865f] md:text-base"
        >
          An immersive murder-mystery dinner. Three hours. One killer at your table.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.2 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#join"
            className="rounded-sm bg-[#a4161a] px-8 py-4 text-center font-special text-lg tracking-wide text-[#f5ecd8] shadow-[0_0_24px_rgba(164,22,26,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c22b25] hover:shadow-[0_0_36px_rgba(164,22,26,0.65)]"
          >
            Join the Game
          </a>
          <a
            href="#dossiers"
            className="rounded-sm border border-[#6b5d43] bg-black/30 px-8 py-4 text-center font-special text-lg tracking-wide text-[#d9cba4] transition-all duration-300 hover:border-[#d8a25a] hover:bg-black/50 hover:text-[#f0e2b8]"
          >
            Examine the Evidence
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#dossiers"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2 text-[#9c8a5f] transition-colors hover:text-[#d8a25a] sm:bottom-28"
        aria-label="Scroll down to the case files"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" aria-hidden />
      </motion.a>
    </section>
  )
}
