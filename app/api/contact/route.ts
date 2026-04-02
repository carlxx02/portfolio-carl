import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { service, name, email, message } = body

    if (!service || !name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    // Initialize Supabase with service role for server-side writes
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const { error } = await supabase.from('messages').insert([
      {
        service,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
        status: 'new',
        created_at: new Date().toISOString(),
      },
    ])

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json({ error: 'Failed to save message' }, { status: 500 })
    }

    // Optional: Send email notification here via Resend / SendGrid
    // await sendNotificationEmail({ name, email, service, message })

    return NextResponse.json({ success: true, message: 'Message received successfully' })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
