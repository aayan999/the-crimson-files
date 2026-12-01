import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

function generateCaseCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `CASE-${code}`
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
    const date = typeof body.date === 'string' ? body.date.trim() : ''
    const timeSlot = typeof body.timeSlot === 'string' ? body.timeSlot.trim() : ''
    const scenario = typeof body.scenario === 'string' ? body.scenario.trim() : ''
    const notes = typeof body.notes === 'string' ? body.notes.trim() : ''
    const players = Number(body.players)

    const errors: Record<string, string> = {}
    if (!name || name.length < 2) errors.name = 'Detective name is required'
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Valid email is required'
    if (!date) errors.date = 'Choose a night for the game'
    if (!timeSlot) errors.timeSlot = 'Choose a time slot'
    if (!scenario) errors.scenario = 'Choose a case scenario'
    if (!Number.isInteger(players) || players < 2 || players > 12) errors.players = 'Party size must be between 2 and 12'

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: 'Validation failed', errors }, { status: 400 })
    }

    let code = generateCaseCode()
    for (let attempt = 0; attempt < 5; attempt++) {
      const exists = await db.booking.findUnique({ where: { code } })
      if (!exists) break
      code = generateCaseCode()
    }

    const booking = await db.booking.create({
      data: {
        code,
        name,
        email,
        phone: phone || null,
        date,
        timeSlot,
        scenario,
        players,
        notes: notes || null,
      },
    })

    return NextResponse.json({ booking }, { status: 201 })
  } catch (err) {
    console.error('Failed to create booking', err)
    return NextResponse.json({ error: 'The case file was lost in transit. Try again.' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const bookings = await db.booking.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: {
        code: true,
        date: true,
        timeSlot: true,
        scenario: true,
        players: true,
        createdAt: true,
      },
    })
    return NextResponse.json({ bookings })
  } catch (err) {
    console.error('Failed to fetch bookings', err)
    return NextResponse.json({ error: 'Evidence locker is jammed' }, { status: 500 })
  }
}
