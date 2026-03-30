import prisma from '@/lib/prisma'
import ProgressBar from '@/components/ProgressBar'
import { AddBadge, Fire } from 'lucide-react'
import { motion } from 'framer-motion'

type Props = { params: { schoolId: string } }

async function getSchool(schoolId: string) {
  return prisma.school.findUnique({ where: { id: schoolId } })
}

async function getUserMock() {
  // Placeholder: integrate with real auth (Supabase/NextAuth) to get current user
  const user = await prisma.user.findFirst()
  return user
}

export default async function Dashboard({ params: { schoolId } }: Props) {
  const school = await getSchool(schoolId)
  const user = await getUserMock()
  if (!school) return <div>School not found</div>
  if (!user) return <div>Please sign in</div>

  const nextLevelXp = user.level * 1000
  const percent = Math.round((user.xp / nextLevelXp) * 100)

  return (
    <div style={{ padding: 16, maxWidth: 540, margin: '0 auto' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {school.logoUrl ? <img src={school.logoUrl} alt="logo" style={{ width: 56, height: 56, borderRadius: 10 }} /> : <div style={{ width: 56, height: 56, background: school.themeColor || '#3b82f6', borderRadius: 10 }} />}
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700 }}>{school.name}</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>XP: {user.xp} • Level: {user.level}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end' }}>
            <Fire size={18} />
            <div>{user.dailyStreak} 🔥</div>
          </div>
        </div>
      </header>

      <main style={{ marginTop: 18 }}>
        <section style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ fontWeight: 700 }}>Current Level</div>
            <div style={{ color: '#6b7280' }}>{user.xp}/{nextLevelXp} XP</div>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ProgressBar percent={percent} />
          </motion.div>
        </section>

        <section style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ fontWeight: 700 }}>Today's Missions</div>
            <div style={{ color: '#6b7280', fontSize: 12 }}>3 left</div>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <div style={{ padding: 12, borderRadius: 8, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>Complete Quiz: Math • +100 XP</div>
            <div style={{ padding: 12, borderRadius: 8, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>Watch Short Lesson: History • +50 XP</div>
          </div>
        </section>

        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ fontWeight: 700 }}>Live Leaderboard</div>
            <div style={{ color: '#6b7280', fontSize: 12 }}>Top 5 this week</div>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {/* Simple leaderboard: fetch top users */}
            {/* For demo, we query top 5 by points */}
            <Leaderboard schoolId={schoolId} />
          </div>
        </section>
      </main>
    </div>
  )
}

async function Leaderboard({ schoolId }: { schoolId: string }) {
  const top = await prisma.user.findMany({ where: { schoolId }, orderBy: { points: 'desc' }, take: 5 })
  return (
    <div>
      {top.map((u, idx) => (
        <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 10, borderRadius: 8, background: '#fff' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: '#f3f4f6' }}>{idx + 1}</div>
            <div>
              <div style={{ fontWeight: 700 }}>{u.name || 'Student'}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>{u.points} pts</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <AddBadge size={18} />
          </div>
        </div>
      ))}
    </div>
  )
}
