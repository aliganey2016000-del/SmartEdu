import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const subdomain = url.searchParams.get('subdomain')
    if (!subdomain) return NextResponse.json({ message: 'missing' }, { status: 400 })

    // Try find by domain, or by name
    const school = await prisma.school.findFirst({ where: { domain: subdomain } })
    if (!school) {
      // also try name fallback
      const byName = await prisma.school.findFirst({ where: { name: subdomain } })
      if (!byName) return NextResponse.json({ message: 'not found' }, { status: 404 })
      return NextResponse.json({ id: byName.id })
    }

    return NextResponse.json({ id: school.id })
  } catch (err) {
    return NextResponse.json({ message: 'error' }, { status: 500 })
  }
}
