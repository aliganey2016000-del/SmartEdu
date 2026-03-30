Developer Prompt (Somali)

Saaxiib,

Halkan waxaa ku yaal dhamaan xogta database-ka (Supabase) iyo API Keys-kii loo baahnaa. Fadlan u isticmaal sidatan:

1) Database Migration:
- Isticmaal `DATABASE_URL` iyo `DIRECT_URL` si aad Prisma schema-ga ugu riixdo (prisma migrate/push) Supabase.

2) Auth Setup:
- U qaabee Supabase Authentication si uu ula shaqeeyo Next.js 15 (App Router). Isticmaal `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, iyo `SUPABASE_SERVICE_ROLE_KEY` sida ku habboon.

3) Tasks Next (priority):
- Multi-tenant Middleware: Maareyn subdomains (school-a.localhost, iwm) + tenant resolution via `domain` ama `schoolId`.
- Student Dashboard (Gamified UI): Isticmaal xogta `xp`, `level`, `points`, `dailyStreak` iyo `achievements` ee schema-ga.

Vision Reminder: Dashboard-ku waa inuu noqdaa `Mobile-first` oo leh ruux `Gaming` ah (Streaks, Points, Progress bars) si uu ardayda uga jeediyo TikTok.

Markaad dhamaystirto migration-ka iyo Middleware-ka, fadlan iila soo laabo screenshot ama demo aan eego.

-- End
