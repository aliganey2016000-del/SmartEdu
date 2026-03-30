import prisma from './prisma'

export async function addXP(userId: string, amount: number) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new Error('User not found')

  const newXp = user.xp + amount
  const updates: any = { xp: newXp }

  // Level up logic: simple threshold (level * 1000)
  const required = user.level * 1000
  if (newXp >= required) {
    updates.level = user.level + 1
    // optional: keep xp carryover
    updates.xp = newXp - required
  }

  const updated = await prisma.user.update({ where: { id: userId }, data: updates })
  await prisma.pointsHistory.create({ data: { userId, amount, reason: 'xp_reward' } })
  return updated
}

export async function updateStreak(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new Error('User not found')

  const last = user.lastActive
  const now = new Date()
  let dailyStreak = user.dailyStreak || 0

  if (!last) {
    dailyStreak = 1
  } else {
    const diff = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))
    if (diff === 1) {
      dailyStreak = (user.dailyStreak || 0) + 1
    } else if (diff > 1) {
      dailyStreak = 1
    }
  }

  const updated = await prisma.user.update({ where: { id: userId }, data: { dailyStreak, lastActive: now } })
  return updated
}
