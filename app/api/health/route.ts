import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
    const key =
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()

    if (!url || !key) {
      return NextResponse.json(
        { ok: false, error: 'Missing Supabase env vars' },
        { status: 500 }
      )
    }

    const supabase = createClient(url, key)
    const { error } = await supabase
      .from('registros')
      .select('id', { head: true, count: 'exact' })
      .limit(1)

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message || JSON.stringify(error) },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { ok: true, timestamp: new Date().toISOString() },
      { status: 200 }
    )
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : typeof err === 'string'
          ? err
          : JSON.stringify(err)

    return NextResponse.json(
      { ok: false, error: message || 'Unknown error' },
      { status: 500 }
    )
  }
}