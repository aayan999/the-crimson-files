'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { playFlipTick, playPaperRustle, playStampThunk } from '@/lib/paper-sound'
import { Loader2, Stamp, TicketCheck } from 'lucide-react'

interface BookingSuccess {
  code: string
  date: string
  timeSlot: string
  scenario: string
  players: number
}

const SCENARIOS = [
  { value: 'manor', label: 'Death at Marrowbone Manor (flagship)' },
  { value: 'train', label: 'Last Train from Ashford' },
  { value: 'gallery', label: 'The Gallery Heist Gone Wrong' },
]

const TIME_SLOTS = ['6:00 PM', '8:30 PM']

const inputClass =
  'border-[#6b5d43] bg-[#f7f0dd] text-[#241d13] placeholder:text-[#8b7b5c] focus-visible:ring-[#a4161a] font-courier'

export default function BookingDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const { toast } = useToast()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [scenario, setScenario] = useState('')
  const [players, setPlayers] = useState(6)
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState<BookingSuccess | null>(null)

  const reset = () => {
    setName('')
    setEmail('')
    setPhone('')
    setDate('')
    setTimeSlot('')
    setScenario('')
    setPlayers(6)
    setNotes('')
    setErrors({})
    setSuccess(null)
  }

  const handleClose = (v: boolean) => {
    if (!v) {
      // Rustle the papers away when the dossier closes
      playPaperRustle(0.35)
      reset()
    }
    onOpenChange(v)
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setErrors({})
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, date, timeSlot, scenario, players, notes }),
      })
      const data = await res.json()
      if (!res.ok) {
        setErrors(data.errors ?? {})
        toast({
          title: 'The form was rejected',
          description: data.error ?? 'Some fields need attention, detective.',
          variant: 'destructive',
        })
        return
      }
      setSuccess(data.booking)
      playStampThunk()
      toast({
        title: 'Case filed successfully',
        description: `Reservation ${data.booking.code} confirmed. Check your post for the summons.`,
      })
    } catch {
      toast({
        title: 'Wire tapped',
        description: 'Could not reach the precinct. Try again shortly.',
        variant: 'destructive',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const today = new Date().toISOString().slice(0, 10)

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[92vh] overflow-y-auto border-[#6b5d43] bg-[#14100b] p-0 sm:max-w-lg">
        <div className="paper-texture m-3 p-6 sm:p-7">
          {success ? (
            <div className="py-6 text-center">
              <TicketCheck className="mx-auto h-14 w-14 text-[#a4161a]" aria-hidden />
              <h3 className="mt-4 font-special text-3xl text-[#241d13]">Case Filed</h3>
              <p className="mt-2 font-courier text-sm text-[#3d3423]">
                Your reservation is on record, detective.
              </p>
              <div className="mx-auto mt-6 inline-block -rotate-2 border-4 border-double border-[#a4161a] px-6 py-4">
                <p className="font-courier text-[10px] uppercase tracking-[0.3em] text-[#a4161a]">
                  Confirmation Code
                </p>
                <p className="mt-1 font-special text-3xl tracking-widest text-[#a4161a]">
                  {success.code}
                </p>
              </div>
              <dl className="mx-auto mt-6 max-w-xs space-y-1 text-left font-courier text-xs text-[#3d3423]">
                <div className="flex justify-between border-b border-dashed border-[#5c4d36]/40 pb-1">
                  <dt>Case</dt>
                  <dd className="font-bold">
                    {SCENARIOS.find((s) => s.value === success.scenario)?.label ?? success.scenario}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-dashed border-[#5c4d36]/40 pb-1">
                  <dt>Night</dt>
                  <dd className="font-bold">
                    {success.date} · {success.timeSlot}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Party</dt>
                  <dd className="font-bold">{success.players} detectives</dd>
                </div>
              </dl>
              <Button
                className="mt-8 bg-[#241d13] font-courier uppercase tracking-widest hover:bg-[#3d3423]"
                onClick={() => {
                  playFlipTick()
                  handleClose(false)
                }}
              >
                Seal the file
              </Button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 font-special text-2xl text-[#241d13]">
                  <Stamp className="h-5 w-5 text-[#a4161a]" aria-hidden />
                  Reservation Form 1953-C
                </DialogTitle>
                <DialogDescription className="font-courier text-xs uppercase tracking-[0.2em] text-[#6b5d43]">
                  Crimson Files Bureau · Complete in triplicate
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={onSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="bk-name" className="font-courier text-xs uppercase tracking-widest text-[#3d3423]">
                      Detective name *
                    </Label>
                    <Input
                      id="bk-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sherlock Holmes"
                      className={inputClass}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <p className="font-courier text-xs text-[#a4161a]">{errors.name}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="bk-email" className="font-courier text-xs uppercase tracking-widest text-[#3d3423]">
                      Wire address (email) *
                    </Label>
                    <Input
                      id="bk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="watson@221b.co"
                      className={inputClass}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <p className="font-courier text-xs text-[#a4161a]">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="bk-phone" className="font-courier text-xs uppercase tracking-widest text-[#3d3423]">
                      Telephone
                    </Label>
                    <Input
                      id="bk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 20 7000 1953"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="bk-players" className="font-courier text-xs uppercase tracking-widest text-[#3d3423]">
                      Party size (2–12)
                    </Label>
                    <Input
                      id="bk-players"
                      type="number"
                      min={2}
                      max={12}
                      value={players}
                      onChange={(e) => setPlayers(Number(e.target.value))}
                      className={inputClass}
                      aria-invalid={!!errors.players}
                    />
                    {errors.players && <p className="font-courier text-xs text-[#a4161a]">{errors.players}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="bk-date" className="font-courier text-xs uppercase tracking-widest text-[#3d3423]">
                      Night of the game *
                    </Label>
                    <Input
                      id="bk-date"
                      type="date"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.date}
                    />
                    {errors.date && <p className="font-courier text-xs text-[#a4161a]">{errors.date}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label className="font-courier text-xs uppercase tracking-widest text-[#3d3423]">
                      Curtain time *
                    </Label>
                    <Select value={timeSlot} onValueChange={(v) => setTimeSlot(v)}>
                      <SelectTrigger
                        className={`${inputClass} data-[placeholder]:text-[#8b7b5c]`}
                        aria-invalid={!!errors.timeSlot}
                      >
                        <SelectValue placeholder="Choose a slot" />
                      </SelectTrigger>
                      <SelectContent className="border-[#6b5d43] bg-[#f7f0dd] text-[#241d13]">
                        {TIME_SLOTS.map((t) => (
                          <SelectItem key={t} value={t} className="font-courier focus:bg-[#e5d9b8]">
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.timeSlot && <p className="font-courier text-xs text-[#a4161a]">{errors.timeSlot}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="font-courier text-xs uppercase tracking-widest text-[#3d3423]">
                    Choose your case *
                  </Label>
                  <Select value={scenario} onValueChange={(v) => setScenario(v)}>
                    <SelectTrigger
                      className={`${inputClass} data-[placeholder]:text-[#8b7b5c]`}
                      aria-invalid={!!errors.scenario}
                    >
                      <SelectValue placeholder="Open the case drawer" />
                    </SelectTrigger>
                    <SelectContent className="border-[#6b5d43] bg-[#f7f0dd] text-[#241d13]">
                      {SCENARIOS.map((s) => (
                        <SelectItem key={s.value} value={s.value} className="font-courier focus:bg-[#e5d9b8]">
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.scenario && <p className="font-courier text-xs text-[#a4161a]">{errors.scenario}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="bk-notes" className="font-courier text-xs uppercase tracking-widest text-[#3d3423]">
                    Notes for the bureau
                  </Label>
                  <Textarea
                    id="bk-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Dietary requirements, birthdays, old grudges to seat apart..."
                    rows={3}
                    className={inputClass}
                  />
                </div>

                <div className="flex items-center justify-between border-t border-dashed border-[#5c4d36]/50 pt-4">
                  <p className="font-courier text-[11px] uppercase tracking-widest text-[#6b5d43]">
                    £49 per detective
                  </p>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#a4161a] font-courier uppercase tracking-widest hover:bg-[#c22b25]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> Filing...
                      </>
                    ) : (
                      'File the booking'
                    )}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
