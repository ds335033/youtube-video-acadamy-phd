import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    const { topic, date, time } = await req.json()

    if (!topic || !date || !time) {
      return NextResponse.json({ error: 'Missing booking details' }, { status: 400 })
    }

    if (user) {
      // In a real scenario, this would create a Stripe checkout session first,
      // and only insert the row into Supabase upon the Stripe webhook success event.
      // For this masterclass environment, we insert it immediately as 'pending_payment'.
      
      const requested_date = new Date(`${date} ${time}`)

      const { error } = await supabase
        .from('mentorship_bookings')
        .insert([
          { 
            user_id: user.id,
            topic,
            requested_date: requested_date.toISOString(),
            amount_due: 1000,
            status: 'pending_payment'
          }
        ])

      if (error) throw error
    }

    // Artificial delay to simulate Stripe API connection
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // In a production app, we would return a Stripe Checkout URL here.
    // e.g. return NextResponse.json({ url: stripeSession.url })
    
    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Mentorship booking error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
