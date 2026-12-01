'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Volume2 } from 'lucide-react'
import { playPaperRustle, playStampThunk } from '@/lib/paper-sound'
import BookingDialog from './BookingDialog'

export default function StampCTA() {
  const [slamming, setSlamming] = useState(false)
  const [stamped, setStamped] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const press = () => {
    if (slamming) return
    setSlamming(true)
    setStamped(true)
    playStampThunk(0.7)
    // Papers shuffle as the form is pulled from the drawer
    setTimeout(() => playPaperRustle(0.55), 180)
    setTimeout(() => {
      setDialogOpen(true)
      setSlamming(false)
    }, 420)
    setTimeout(() => setSlamming(false), 500)
  }

  return (
    <section
      id="join"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-label="Join the game — booking"
    >
      {/* Spotlight on the paperwork */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(255,199,102,0.10), transparent 70%)',
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="mb-3 font-courier text-xs uppercase tracking-[0.35em] text-[#d8a25a]">
          Applications now open · Autumn season 1953
        </p>
        <h2 className="mb-4 font-special text-4xl text-[#efe4c8] sm:text-5xl">
          Take Your Seat at the Table
        </h2>
        <p className="mx-auto mb-14 max-w-xl font-courier text-sm text-[#9c8f6d] sm:text-base">
          Press the stamp to pull Form 1953-C. Three hours, six suspects,
          and a killer who has already read the script.
        </p>

        <div className="relative mx-auto max-w-2xl">
          {/* The paper sheet on the desk */}
          <div className="paper-texture relative rotate-1 rounded-[2px] px-6 pb-16 pt-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:px-12">
            <div className="tape -top-3 left-10 rotate-[-6deg]" aria-hidden />
            <div className="tape -top-3 right-10 rotate-[5deg]" aria-hidden />

            <p className="font-courier text-[10px] uppercase tracking-[0.4em] text-[#6b5d43]">
              Crimson Files Bureau · Form 1953-C
            </p>
            <h3 className="mt-2 font-special text-2xl text-[#241d13] sm:text-3xl">
              OFFICIAL NOTICE OF INQUEST
            </h3>
            <div className="mx-auto mt-4 max-w-sm space-y-1.5 text-left">
              <div className="h-px w-full bg-[#5c4d36]/30" />
              <div className="h-px w-11/12 bg-[#5c4d36]/30" />
              <div className="h-px w-full bg-[#5c4d36]/30" />
              <div className="h-px w-4/5 bg-[#5c4d36]/30" />
              <div className="h-px w-full bg-[#5c4d36]/30" />
            </div>
            <p className="mt-5 font-courier text-[11px] uppercase tracking-[0.25em] text-[#8b6f3e]">
              Signature of the presiding detective is required below
            </p>

            {/* Ink imprint left on the paper after pressing */}
            {stamped && (
              <motion.div
                initial={{ opacity: 0, scale: 1.3, rotate: -14 }}
                animate={{ opacity: 0.85, scale: 1, rotate: -12 }}
                transition={{ duration: 0.35, ease: 'backOut' }}
                className="pointer-events-none absolute -right-2 bottom-6 select-none border-4 border-double border-[#a4161a]/80 px-4 py-2 sm:right-8"
              >
                <p className="font-courier text-xs font-bold uppercase tracking-[0.3em] text-[#a4161a]">
                  Summons
                </p>
                <p className="font-courier text-[9px] uppercase tracking-[0.25em] text-[#a4161a]/80">
                  Issued · Bureau
                </p>
              </motion.div>
            )}
          </div>

          {/* The giant rubber stamp */}
          <motion.button
            type="button"
            onClick={press}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.82, y: 8 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            aria-haspopup="dialog"
            aria-label="Press the stamp to join the game and open the booking form"
            className={`group relative z-10 -mt-14 inline-flex select-none flex-col items-center rounded-sm border-[6px] border-double border-[#e05248] bg-[#a4161a]/95 px-8 py-6 shadow-[0_18px_40px_rgba(0,0,0,0.7),inset_0_0_0_3px_rgba(0,0,0,0.25),inset_0_2px_0_rgba(255,255,255,0.15)] sm:-mt-16 sm:px-14 sm:py-8 ${
              slamming ? 'stamp-slam' : ''
            }`}
          >
            <span
              className="font-special text-3xl leading-none tracking-wide text-[#f5ecd8] sm:text-5xl"
              style={{ textShadow: '0 2px 0 rgba(0,0,0,0.35)' }}
            >
              JOIN THE GAME
            </span>
            <span className="mt-3 inline-flex items-center gap-2 font-courier text-[10px] font-bold uppercase tracking-[0.45em] text-[#f5ecd8]/80 sm:text-xs">
              Press hard
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
            {/* wood handle grip shadow */}
            <span
              className="pointer-events-none absolute inset-x-6 top-1 h-1 rounded-full bg-white/15"
              aria-hidden
            />
          </motion.button>

          {/* Ink pad beside the stamp */}
          <div
            className="absolute -bottom-6 right-4 hidden rotate-3 items-center rounded-sm border-2 border-[#5c0d0d] bg-[#6e1215] px-4 py-2 shadow-lg sm:flex"
            aria-hidden
          >
            <span className="font-courier text-[9px] uppercase tracking-[0.3em] text-[#e8dfc8]/70">
              Crimson Red No. 2
            </span>
          </div>
        </div>

        <p className="mt-12 inline-flex items-center gap-2 font-courier text-[11px] uppercase tracking-[0.25em] text-[#6b5d43]">
          <Volume2 className="h-3.5 w-3.5" aria-hidden />
          Sound on — the bureau stamps loudly
        </p>
      </div>

      <BookingDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </section>
  )
}
