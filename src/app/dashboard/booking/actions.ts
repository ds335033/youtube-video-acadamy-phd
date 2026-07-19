'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function submitBooking(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const sessionDate = formData.get('session_date') as string
  
  if (!sessionDate) {
    redirect('/dashboard/booking?error=Missing date')
  }

  // Create booking
  const { error } = await supabase
    .from('bookings')
    .insert({
      user_id: user.id,
      session_date: new Date(sessionDate).toISOString(),
      status: 'pending'
    })

  if (error) {
    redirect(`/dashboard/booking?error=${error.message}`)
  }

  revalidatePath('/dashboard/booking')
  redirect('/dashboard/booking?success=true')
}
