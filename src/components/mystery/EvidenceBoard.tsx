'use client'

import { useEffect, useRef, useState } from 'react'
import { GitBranch, MousePointerClick } from 'lucide-react'

interface Node {
  id: string
  label: string
  sub: string
  x: number // percent across the board
  y: number // percent down the board
  kind: 'suspect' | 'evidence'
  initials: string
}

const NODES: Node[] = [
  { id: 'va', label: 'V. Ashwood', sub: 'The Host', x: 12, y: 22, kind: 'suspect', initials: 'VA' },
  { id: 'eh', label: 'E. Hart', sub: 'The Songstress', x: 32, y: 12, kind: 'suspect', initials: 'EH' },
  { id: 'jm', label: 'Dr. Marrow', sub: 'The Physician', x: 53, y: 16, kind: 'suspect', initials: 'JM' },
  { id: 'rf', label: 'Col. Fitzpayne', sub: 'The Colonel', x: 73, y: 12, kind: 'suspect', initials: 'RF' },
  { id: 'ms', label: 'Mme Seraphine', sub: 'The Spiritualist', x: 89, y: 28, kind: 'suspect', initials: 'MS' },
  { id: 'mg', label: 'Mr. Graves', sub: 'The Butler', x: 50, y: 40, kind: 'suspect', initials: 'MG' },
  { id: 'glove', label: 'Torn Glove', sub: 'Staircase', x: 18, y: 58, kind: 'evidence', initials: 'GL' },
  { id: 'vial', label: 'Laudanum', sub: 'Empty bottle', x: 37, y: 66, kind: 'evidence', initials: 'LD' },
  { id: 'will', label: 'Burnt Will', sub: 'Fireplace', x: 61, y: 58, kind: 'evidence', initials: 'WL' },
  { id: 'cards', label: 'Whist Deck', sub: 'Card room', x: 80, y: 60, kind: 'evidence', initials: 'CD' },
  { id: 'stick', label: 'Candlestick', sub: 'Blunt trauma', x: 28, y: 84, kind: 'evidence', initials: 'CS' },
  { id: 'ledger', label: 'Debt Ledger', sub: '£4,000 owed', x: 70, y: 84, kind: 'evidence', initials: 'DL' },
]

const EDGES: Array<[string, string]> = [
  ['va', 'glove'], ['va', 'will'], ['va', 'eh'],
  ['eh', 'glove'], ['eh', 'mg'],
  ['jm', 'vial'], ['jm', 'will'],
  ['rf', 'cards'], ['rf', 'ledger'],
  ['ms', 'stick'], ['ms', 'ledger'],
  ['mg', 'stick'], ['mg', 'will'], ['mg', 'vial'],
]

const NODE_BY_ID = Object.fromEntries(NODES.map((n) => [n.id, n]))

function sagPath(from: Node, to: Node): string {
  const mx = (from.x + to.x) / 2
  const my = (from.y + to.y) / 2 + Math.min(9, Math.hypot(to.x - from.x, to.y - from.y) * 0.24)
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`
}

function BoardNode({
  node,
  dimmed,
  onEnter,
  onLeave,
}: {
  node: Node
  dimmed: boolean
  onEnter: () => void
  onLeave: () => void
}) {
  const isSuspect = node.kind === 'suspect'
  return (
    <div
      className="absolute flex flex-col items-center transition-all duration-300"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        transform: 'translate(-50%, 0)',
        zIndex: dimmed ? 1 : 2,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <button
        type="button"
        onFocus={onEnter}
        onBlur={onLeave}
        aria-label={`${node.label} — ${node.sub}. Trace connections.`}
        className={`paper-texture group relative block rounded-[2px] shadow-[0_6px_14px_rgba(0,0,0,0.55)] transition-all duration-300 hover:scale-105 hover:rotate-0 ${
          isSuspect ? 'w-[74px] p-1.5 sm:w-[104px] sm:p-2' : 'w-[62px] p-1 sm:w-[88px] sm:p-1.5'
        } ${dimmed ? 'opacity-45 saturate-50' : 'opacity-100'}`}
      >
        <div
          className={`flex items-center justify-center border border-[#5c4d36]/50 ${
            isSuspect ? 'h-12 sm:h-[72px]' : 'h-10 sm:h-14'
          } bg-[#241d13]`}
        >
          <span
            className={`font-special ${
              isSuspect ? 'text-lg sm:text-2xl' : 'text-sm sm:text-xl'
            } ${isSuspect ? 'text-[#d8a25a]' : 'text-[#9c8f6d]'}`}
          >
            {node.initials}
          </span>
        </div>
        <p className="mt-1 truncate px-0.5 text-center font-courier text-[8px] font-bold uppercase leading-tight tracking-wide text-[#241d13] sm:text-[10px]">
          {node.label}
        </p>
        <p className="truncate px-0.5 pb-0.5 text-center font-courier text-[7px] uppercase leading-tight text-[#6b5d43] sm:text-[9px]">
          {node.sub}
        </p>
        {/* pushpin */}
        <span
          className="absolute -top-[7px] left-1/2 h-[14px] w-[14px] -translate-x-1/2 rounded-full border border-[#5c0d0d] bg-[radial-gradient(circle_at_35%_30%,#e45a52,#a4161a_55%,#5c0d0d)] shadow-md"
          aria-hidden
        />
      </button>
    </div>
  )
}

export default function EvidenceBoard() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [drawn, setDrawn] = useState(false)
  const boardRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = boardRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setDrawn(true)
          obs.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const connectedIds = new Set<string>()
  if (hovered) {
    connectedIds.add(hovered)
    EDGES.forEach(([a, b]) => {
      if (a === hovered) connectedIds.add(b)
      if (b === hovered) connectedIds.add(a)
    })
  }

  return (
    <section
      id="evidence"
      ref={boardRef}
      className="relative overflow-hidden py-20 sm:py-28"
      aria-label="Evidence board with suspect connections"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <p className="mb-3 inline-flex items-center gap-2 font-courier text-xs uppercase tracking-[0.35em] text-[#c23b2e]">
            <GitBranch className="h-4 w-4" aria-hidden />
            Investigator&apos;s Wall
          </p>
          <h2 className="font-special text-4xl text-[#efe4c8] sm:text-5xl">Follow the Red String</h2>
          <p className="mx-auto mt-4 flex max-w-xl flex-wrap items-center justify-center gap-2 font-courier text-sm text-[#9c8f6d] sm:text-base">
            <MousePointerClick className="h-4 w-4 text-[#d8a25a]" aria-hidden />
            Hover a card to trace its conspiracy.
          </p>
        </div>

        {/* Corkboard with wooden frame */}
        <div className="rounded-sm border-[14px] border-[#3a2a18] bg-[#241a10] p-1 shadow-[0_20px_60px_rgba(0,0,0,0.7)] sm:border-[18px]">
          <div className="cork-texture grain-overlay relative aspect-[3/4] w-full overflow-hidden sm:aspect-[16/9]">
            {/* Red strings */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              {EDGES.map(([a, b], i) => {
                const na = NODE_BY_ID[a]
                const nb = NODE_BY_ID[b]
                if (!na || !nb) return null
                const strong = hovered ? connectedIds.has(a) && connectedIds.has(b) : true
                const d = sagPath(na, nb)
                return (
                  <g key={i}>
                    <path d={d} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" transform="translate(0.4 0.6)" />
                    <path
                      d={d}
                      fill="none"
                      stroke={strong ? '#d3352b' : '#7e201d'}
                      strokeWidth={strong ? 2.2 : 1.4}
                      strokeLinecap="round"
                      opacity={hovered && !strong ? 0.35 : 0.95}
                      vectorEffect="non-scaling-stroke"
                      className={`string-draw ${drawn ? 'drawn' : ''}`}
                      style={{ transitionDelay: `${i * 90}ms` }}
                    />
                  </g>
                )
              })}
            </svg>

            {/* Nodes */}
            {NODES.map((n) => (
              <BoardNode
                key={n.id}
                node={n}
                dimmed={!!hovered && !connectedIds.has(n.id)}
                onEnter={() => setHovered(n.id)}
                onLeave={() => setHovered(null)}
              />
            ))}

            {/* Case title pinned at top-left of the cork */}
            <div
              className="absolute left-[2%] top-[3%] hidden -rotate-2 md:block"
              aria-hidden
            >
              <div className="bg-[#f7d34d] px-3 py-2 shadow-lg">
                <p className="font-courier text-[11px] font-bold uppercase tracking-widest text-[#241d13]">
                  Who killed the creditor?
                </p>
                <p className="font-courier text-[9px] uppercase tracking-widest text-[#5c4d36]">
                  — Det. Rourke, 11:58 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center font-courier text-xs uppercase tracking-[0.25em] text-[#6b5d43]">
          Twelve exhibits · Fourteen connections · One unbreakable thread
        </p>
      </div>
    </section>
  )
}
