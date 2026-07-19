-- Create Profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  full_name text,
  avatar_url text,
  updated_at timestamp with time zone
);

-- Create Courses table
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  price numeric(10, 2) default 0.00,
  is_published boolean default false,
  created_at timestamp with time zone default now()
);

-- Create Modules table
create table public.modules (
  id uuid default gen_random_uuid() primary key,
  course_id uuid references public.courses on delete cascade not null,
  title text not null,
  video_url text,
  content text,
  order_index integer not null,
  created_at timestamp with time zone default now()
);

-- Create Enrollments table
create table public.enrollments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  course_id uuid references public.courses on delete cascade not null,
  enrolled_at timestamp with time zone default now(),
  unique(user_id, course_id)
);

-- Create Bookings table (for 1-on-1s)
create table public.bookings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  session_date timestamp with time zone not null,
  status text default 'pending', -- pending, confirmed, completed, cancelled
  meeting_link text,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.enrollments enable row level security;
alter table public.bookings enable row level security;

-- Policies

-- Profiles: Users can view their own profile, or maybe public profiles?
create policy "Users can view own profile"
on public.profiles for select
using (auth.uid() = id);

create policy "Users can update own profile"
on public.profiles for update
using (auth.uid() = id);

-- Courses: Anyone can view published courses
create policy "Anyone can view published courses"
on public.courses for select
using (is_published = true);

-- Modules: Only enrolled users can view modules for a course
create policy "Enrolled users can view modules"
on public.modules for select
using (
  exists (
    select 1 from public.enrollments
    where user_id = auth.uid() and course_id = modules.course_id
  )
);

-- Enrollments: Users can view their own enrollments
create policy "Users can view own enrollments"
on public.enrollments for select
using (auth.uid() = user_id);

-- Bookings: Users can view their own bookings
create policy "Users can view own bookings"
on public.bookings for select
using (auth.uid() = user_id);

create policy "Users can insert own bookings"
on public.bookings for insert
with check (auth.uid() = user_id);
