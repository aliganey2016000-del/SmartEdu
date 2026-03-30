import React from 'react'

export default function ProgressBar({ percent }: { percent: number }) {
  return (
    <div style={{ background: '#e5e7eb', borderRadius: 8, height: 12, overflow: 'hidden' }}>
      <div style={{ width: `${Math.min(100, percent)}%`, height: '100%', background: '#3b82f6' }} />
    </div>
  )
}
