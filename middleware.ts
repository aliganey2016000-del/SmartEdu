import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Middleware extracts subdomain and resolves the school via an internal API.
export async function middleware(req: NextRequest) {
  const hostHeader = req.headers.get('host') || ''
  const host = hostHeader.split(':')[0] // strip port

  // Handle localhost patterns like abc.localhost and production like abc.smartedu.com
  const parts = host.split('.')
  let subdomain = ''
  if (parts.length === 1) {
    subdomain = parts[0]
  } else if (parts.length >= 2) {
    // if host is like localhost or 127.0.0.1, leave subdomain empty
    if (parts[parts.length - 2] === 'localhost') {
      subdomain = parts[0]
    } else {
      subdomain = parts[0]
    }
  }

  // Ignore common root hosts
  if (!subdomain || subdomain === 'www' || subdomain === 'smartedu' || subdomain === 'localhost') {
    return NextResponse.next()
  }

  try {
    const origin = `${req.nextUrl.protocol}//${hostHeader}`
    const res = await fetch(`${origin}/api/resolve-school?subdomain=${encodeURIComponent(subdomain)}`)
    if (res.ok) {
      const data = await res.json()
      const schoolId = data.id
      // rewrite to the school dashboard route
      const dest = new URL(`/app/${schoolId}/dashboard`, req.url)
      return NextResponse.rewrite(dest)
    } else {
      return NextResponse.rewrite(new URL('/404', req.url))
    }
  } catch (err) {
    return NextResponse.rewrite(new URL('/404', req.url))
  }
}

export const config = {
  matcher: ['/(.*)'],
}
