-- ════════════════════════════════════════════════════════════
--  Devmasarker Portfolio — Supabase schema
--  Supabase Dashboard → SQL Editor → এই পুরো ফাইল পেস্ট করে Run করুন
-- ════════════════════════════════════════════════════════════

-- ── Admins ──────────────────────────────────────────────────
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ── Projects ────────────────────────────────────────────────
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  category    text not null default '',
  tech        text[] not null default '{}',
  summary_en  text not null default '',
  summary_bn  text not null default '',
  body_en     text not null default '',
  body_bn     text not null default '',
  cover_url   text not null default '',
  gallery     text[] not null default '{}',
  live_url    text not null default '',
  featured    boolean not null default true,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);
alter table public.projects enable row level security;

drop policy if exists "projects public read" on public.projects;
create policy "projects public read" on public.projects for select using (true);
drop policy if exists "projects admin write" on public.projects;
create policy "projects admin write" on public.projects for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ── Testimonials ────────────────────────────────────────────
create table if not exists public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  role        text not null default '',
  quote_en    text not null default '',
  quote_bn    text not null default '',
  avatar_url  text not null default '',
  rating      int not null default 5 check (rating between 1 and 5),
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);
alter table public.testimonials enable row level security;

drop policy if exists "testimonials public read" on public.testimonials;
create policy "testimonials public read" on public.testimonials for select using (true);
drop policy if exists "testimonials admin write" on public.testimonials;
create policy "testimonials admin write" on public.testimonials for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ── Messages (contact form) ─────────────────────────────────
create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  budget      text not null default '',
  message     text not null,
  read        boolean not null default false,
  created_at  timestamptz not null default now()
);
alter table public.messages enable row level security;

-- যে কেউ মেসেজ পাঠাতে পারবে, কিন্তু পড়তে/মুছতে পারবে শুধু এডমিন
drop policy if exists "messages public insert" on public.messages;
create policy "messages public insert" on public.messages for insert to anon, authenticated
  with check (
    char_length(name) between 1 and 200
    and char_length(email) between 3 and 200
    and char_length(message) between 1 and 5000
    and read = false
  );
drop policy if exists "messages admin read" on public.messages;
create policy "messages admin read" on public.messages for select to authenticated using (public.is_admin());
drop policy if exists "messages admin update" on public.messages;
create policy "messages admin update" on public.messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "messages admin delete" on public.messages;
create policy "messages admin delete" on public.messages for delete to authenticated using (public.is_admin());

-- ── Storage bucket (ছবি) ────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

drop policy if exists "portfolio public read" on storage.objects;
create policy "portfolio public read" on storage.objects for select using (bucket_id = 'portfolio');
drop policy if exists "portfolio admin insert" on storage.objects;
create policy "portfolio admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'portfolio' and public.is_admin());
drop policy if exists "portfolio admin update" on storage.objects;
create policy "portfolio admin update" on storage.objects for update to authenticated using (bucket_id = 'portfolio' and public.is_admin());
drop policy if exists "portfolio admin delete" on storage.objects;
create policy "portfolio admin delete" on storage.objects for delete to authenticated using (bucket_id = 'portfolio' and public.is_admin());

-- ── নমুনা ডেটা (পরে /admin থেকে বদলে নিন) ─────────────────────
insert into public.projects (slug, title, category, tech, summary_en, summary_bn, live_url, sort_order) values
  ('ecommerce-agency', 'Marketplace Growth Agency', 'WordPress · Lead generation', '{WordPress,"Elementor Pro",GSAP}',
   'A conversion-focused website for an agency managing Amazon, Walmart and eBay stores.',
   'Amazon, Walmart ও eBay স্টোর পরিচালনাকারী একটি এজেন্সির জন্য কনভার্শন-কেন্দ্রিক ওয়েবসাইট।', '#', 1),
  ('executive-search', 'Executive Search Firm', 'WordPress · Corporate', '{WordPress,"Elementor Pro"}',
   'A premium, trust-building corporate site for a boutique executive search firm.',
   'একটি বুটিক এক্সিকিউটিভ সার্চ ফার্মের জন্য প্রিমিয়াম কর্পোরেট সাইট।', '#', 2),
  ('film-camp', 'Film Camp', 'Webflow · CMS', '{Webflow,CMS,Interactions}',
   'A Webflow site with a scalable CMS architecture for camps, mentors and sessions.',
   'ক্যাম্প, মেন্টর ও সেশনের জন্য স্কেলেবল CMS কাঠামোসহ একটি Webflow সাইট।', '#', 3)
on conflict (slug) do nothing;

insert into public.testimonials (name, role, quote_en, quote_bn, sort_order)
select 'Client Name', 'Founder, Company', 'Placeholder testimonial — replace it from the admin panel.', 'নমুনা মতামত — এডমিন প্যানেল থেকে বদলে নিন।', 1
where not exists (select 1 from public.testimonials);

-- ════════════════════════════════════════════════════════════
--  শেষ ধাপ: Authentication → Users → "Add user" দিয়ে নিজের ইউজার বানান,
--  তারপর নিচের লাইনে নিজের ইমেইল বসিয়ে Run করুন:
--
--  insert into public.admins (user_id)
--  select id from auth.users where email = 'you@example.com';
-- ════════════════════════════════════════════════════════════
