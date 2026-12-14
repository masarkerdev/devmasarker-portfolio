# masarker. — Portfolio (Next.js + GSAP + Three.js + Supabase)

মডার্ন, অ্যানিমেশন-ভরা ফ্রিল্যান্স পোর্টফোলিও। EN/বাংলা toggle, /admin প্যানেল থেকে প্রজেক্ট, ক্লায়েন্টের মতামত আর মেসেজ ম্যানেজ করা যায়।

## ফিচার

- **Preloader**: ০০০ থেকে ১০০ পর্যন্ত কাউন্টার, তারপর clip-path দিয়ে সরে যায় (প্রতি সেশনে একবার দেখায়)
- **Page transition**: পেইজ বদলালে বেগুনি overlay দিয়ে wipe
- **SplitText**: ইংরেজিতে অক্ষর ধরে, বাংলায় শব্দ ধরে লেখা উঠে আসে (যুক্তাক্ষর যেন না ভাঙে)
- **Three.js hero**: ঢেউ খেলানো shader blob আর কণা, মাউস ও স্ক্রলের সাথে নড়ে। **শুধু ডেস্কটপে চলে**; মোবাইলে বন্ধ থাকে, সেখানে CSS gradient দেখায়
- **Lenis** smooth scroll, ScrollTrigger-এর সাথে sync করা
- Custom cursor (কার্ডের উপর গেলে "View" লেখা দেখায়), magnetic বাটন
- **Projects**: ডেস্কটপে pin করা horizontal scroll আর parallax, মোবাইলে vertical কার্ড
- Words-scrub about টেক্সট, স্ট্যাট কাউন্টার, velocity-skew মার্কি, স্ক্রলে আঁকা হওয়া টাইমলাইন, tilt আর spotlight কার্ড
- প্রতিটি প্রজেক্টের নিজস্ব কেস স্টাডি পেইজ (`/projects/[slug]`)
- **/admin**: Supabase লগইন, প্রজেক্ট আর মতামতের CRUD, ছবি আপলোড, কন্টাক্ট মেসেজ পড়া
- `prefers-reduced-motion` সম্মান করে

## ১. লোকালি চালানো

```bash
npm install
cp .env.example .env.local   # Supabase-এর মান বসান (না দিলেও নমুনা ডেটা দিয়ে চলবে)
npm run dev                  # http://localhost:3000
```

## ২. Supabase সেটআপ

1. [supabase.com](https://supabase.com)-এ একটা নতুন প্রজেক্ট খুলুন
2. **SQL Editor** → `supabase/schema.sql` ফাইলের পুরোটা পেস্ট করে **Run** করুন (টেবিল, RLS, storage bucket আর নমুনা ডেটা তৈরি হবে)
3. **Authentication → Users → Add user**: নিজের ইমেইল আর পাসওয়ার্ড দিয়ে ইউজার বানান
4. SQL Editor-এ চালান:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
   ```
5. **Authentication → Sign In / Providers → "Allow new users to sign up" বন্ধ করুন** (নিরাপত্তার জন্য)
6. **Project Settings → API** থেকে URL আর `anon` key কপি করে `.env.local`-এ বসান

এরপর `http://localhost:3000/admin`-এ লগইন করে আসল প্রজেক্ট যোগ করুন।

## ৩. নিজের তথ্য বসানো

| কী বদলাবেন | কোথায় |
|---|---|
| নাম, ইমেইল, সোশ্যাল লিংক, skills | `lib/site.ts` |
| সাইটের সব লেখা (EN + বাংলা): hero, about, services, timeline | `lib/i18n.ts` |
| প্রোফাইল ছবি | `public/me.jpg` (না থাকলে "MS" initials দেখাবে) |
| রেজিউমে | `public/resume.pdf` |
| রং | `tailwind.config.ts` আর `app/globals.css` (`--accent`) |

> ⚠️ `lib/i18n.ts`-এর Journey টাইমলাইনের সাল (২০১৮, ২০২১, ২০২৪) আর কিছু লেখা নমুনা হিসেবে দেওয়া। নিজের আসল তথ্য দিয়ে বদলে নিন।

## ৪. Vercel-এ Deploy

1. প্রজেক্টটা GitHub-এ push করুন
2. [vercel.com](https://vercel.com) → **Add New Project** → repo বাছাই করুন
3. **Environment Variables**-এ `NEXT_PUBLIC_SUPABASE_URL` আর `NEXT_PUBLIC_SUPABASE_ANON_KEY` দিন → Deploy
4. **Settings → Domains**-এ নিজের ডোমেইন যোগ করুন, তারপর `lib/site.ts`-এ `url` আপডেট করুন

এডমিনে সেভ করলে সাইট সাথে সাথে আপডেট হয় (`/api/revalidate`)। তা ছাড়াও প্রতি ৬০ সেকেন্ডে নিজে থেকে রিফ্রেশ হয়।

## ফোল্ডার কাঠামো

```
app/
  page.tsx               হোমপেইজ (সব সেকশন)
  projects/[slug]/       কেস স্টাডি পেইজ
  admin/                 এডমিন প্যানেল
  api/revalidate/        এডমিন সেভের পর cache রিফ্রেশ
  template.tsx           page transition (enter)
components/
  Providers.tsx          Lenis, ভাষা, GSAP plugin রেজিস্টার
  Preloader / Cursor / Magnetic / TransitionLink / Navbar / Footer
  ThreeBackground.tsx    WebGL hero (শুধু ডেস্কটপ)
  sections/              Hero, About, Services, SkillsMarquee, Projects, Journey, Testimonials, Contact
  admin/                 CrudPanel, Messages
lib/                     site.ts, i18n.ts, supabase, queries, fallback data
supabase/schema.sql
```
