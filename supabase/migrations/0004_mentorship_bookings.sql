-- Migration 0004: Mentorship Bookings Table

CREATE TABLE IF NOT EXISTS public.mentorship_bookings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    topic TEXT NOT NULL,
    requested_date TIMESTAMP WITH TIME ZONE NOT NULL,
    duration_hours INTEGER DEFAULT 1,
    status TEXT DEFAULT 'pending_payment', -- 'pending_payment', 'confirmed', 'completed', 'cancelled'
    amount_due INTEGER DEFAULT 1000, -- Amount in USD
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Row Level Security (RLS) setup
ALTER TABLE public.mentorship_bookings ENABLE ROW LEVEL SECURITY;

-- Read/Write Access Policies
CREATE POLICY "Users can view their own bookings" ON public.mentorship_bookings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own bookings" ON public.mentorship_bookings FOR INSERT WITH CHECK (auth.uid() = user_id);
