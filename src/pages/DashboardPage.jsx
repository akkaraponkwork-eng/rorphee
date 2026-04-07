import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLiff } from '../hooks/useLiff.jsx'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { profile } = useLiff()

  // Mock Data (In real app, fetch from API)
  const enlistDate = new Date('2026-05-03')
  const nextMeetDate = new Date('2026-07-15') // First leave or visit
  const dischargeDate = new Date('2027-05-03')
  const partnerNickname = 'อ้วน'

  const [timeLeft, setTimeLeft] = useState(getTimeLeft(nextMeetDate))
  const progressPercent = getProgressPercentage(enlistDate, dischargeDate)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(nextMeetDate))
    }, 1000)
    return () => clearInterval(timer)
  }, [nextMeetDate])

  return (
    <div className="page" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-3xl)' }}>
      {/* Header with Status */}
      <div className="animate-fade-in-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
           <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-success)', boxShadow: '0 0 10px var(--color-success)' }} />
           <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
             AI กำลังรอคุยกับ{partnerNickname}อยู่...
           </span>
        </div>
        {profile && (
          <img 
            src={profile.pictureUrl} 
            alt="Profile" 
            style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--color-primary-light)' }} 
          />
        )}
      </div>

      {/* Main Countdown Card */}
      <div id="capture-area" className="card animate-fade-in-up delay-100" style={{ 
        textAlign: 'center', 
        marginBottom: 'var(--space-lg)',
        background: 'linear-gradient(180deg, rgba(30, 20, 50, 0.8) 0%, rgba(15, 10, 26, 0.9) 100%)',
        padding: 'var(--space-2xl) var(--space-lg)'
      }}>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-primary-light)', marginBottom: 'var(--space-lg)', letterSpacing: '1px', textTransform: 'uppercase' }}>
          วันที่รอคอย... จะได้เจอกันใน
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 'var(--space-xs)', marginBottom: 'var(--space-xl)' }}>
          <span style={{ fontSize: '5rem', fontWeight: 700, fontFamily: 'Outfit', color: 'var(--color-text-primary)', lineHeight: 1 }}>
            {timeLeft.days}
          </span>
          <span style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', fontWeight: 300 }}>วัน</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-lg)' }}>
          <TimeUnit value={timeLeft.hours} label="ชม." />
          <TimeUnit value={timeLeft.minutes} label="นาที" />
          <TimeUnit value={timeLeft.seconds} label="วิ" />
        </div>
      </div>

      {/* Training Progress Widget */}
      <div className="card animate-fade-in-up delay-200" style={{ marginBottom: 'var(--space-lg)', padding: 'var(--space-lg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>ความอดทนของเรา</span>
          <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-accent)' }}>{progressPercent}%</span>
        </div>
        
        <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
          <div style={{ 
            width: `${progressPercent}%`, 
            height: '100%', 
            background: 'linear-gradient(90deg, var(--color-primary) 0%, var(--color-accent) 100%)',
            borderRadius: 'var(--radius-full)',
            boxShadow: '0 0 10px var(--color-primary-glow)'
          }} />
        </div>
        
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 'var(--space-sm)', textAlign: 'right' }}>
          ผ่านมาแล้ว {Math.floor((new Date() - enlistDate) / (1000 * 60 * 60 * 24))} วัน จากทั้งหมด
        </p>
      </div>

      {/* Action Buttons */}
      <div className="animate-fade-in-up delay-300" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <button 
          className="btn btn-primary" 
          onClick={() => navigate('/diary')}
          style={{ width: '100%', padding: 'var(--space-md)', borderRadius: 'var(--radius-lg)' }}
        >
          📖 อ่าน Secret Diary (สรุปรายสัปดาห์)
        </button>
        
        <button 
          className="btn btn-outline" 
          onClick={() => alert('🎨 กำลังสร้างภาพความซึ้ง... เตรียมแชร์ลง IG Story ได้เลย!')}
          style={{ width: '100%', padding: 'var(--space-md)', borderRadius: 'var(--radius-lg)', display: 'flex', gap: 'var(--space-sm)' }}
        >
          📸 อวดความอดทนลง IG Story
        </button>
      </div>

      {/* Footer Note */}
      <div className="animate-fade-in-up delay-400" style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
         <p style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--color-text-muted)' }}>
           "ไกลแค่ไหน... ใจยังอยู่ใกล้ๆ {partnerNickname} เสมอ" 💜
         </p>
      </div>
    </div>
  )
}

function TimeUnit({ value, label }) {
  return (
    <div style={{ textAlign: 'center', minWidth: '45px' }}>
      <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
        {String(value).padStart(2, '0')}
      </p>
      <p style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>{label}</p>
    </div>
  )
}

function getTimeLeft(target) {
  const diff = target - new Date()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  }
}

function getProgressPercentage(start, end) {
  const total = end - start
  const elapsed = new Date() - start
  return Math.min(100, Math.max(0, Math.floor((elapsed / total) * 100)))
}

function getProgress(startDate, endDate) {
  const now = new Date()
  const total = endDate - startDate
  const elapsed = now - startDate
  return Math.min(100, Math.max(0, Math.round((elapsed / total) * 100)))
}
