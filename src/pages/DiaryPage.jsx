import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function DiaryPage() {
  const navigate = useNavigate()
  const [showSecretMode, setShowSecretMode] = useState(false)

  // Mock Diary Data
  const weeklyRecaps = [
    {
      date: 'สัปดาห์ที่ 1',
      summary: 'อ้วนบ่นเหงา 3 ครั้ง และพูดถึงเรื่องที่อยากไปกินปิ้งย่างด้วยกันบ่อยมาก แต่โดยรวมยังอารมณ์ดีอยู่ เพราะเพื่อนๆ มาหาที่บ้าน',
      trend: '85%'
    },
    {
      date: 'สัปดาห์ที่ 2',
      summary: 'สัปดาห์นี้ดูงอแงนิดหน่อยช่วงวันพุธ เพราะบ่นว่าคิดถึงมากเป็นพิเศษ แต่พอ AI ส่งสติกเกอร์หน้ากวนๆ ไปให้ก็ขำและดีขึ้น',
      trend: '70%'
    }
  ]

  return (
    <div className="page" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-3xl)' }}>
      {/* Back Button */}
      <button 
        onClick={() => navigate('/dashboard')}
        style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: 'var(--space-lg)', cursor: 'pointer' }}
      >
        ← กลับไปหน้า Dashboard
      </button>

      <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: 'var(--space-xs)', background: 'linear-gradient(135deg, #f1e8ff 0%, #a78bfa 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Secret Diary 📖
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>ความในใจที่แฟนฝากไว้ให้คุณ</p>
      </div>

      {/* Secret Mode Toggle */}
      <div className="animate-fade-in-up delay-100" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 'var(--space-md)' }}>
         <button 
          onClick={() => setShowSecretMode(!showSecretMode)}
          className="btn btn-outline"
          style={{ padding: 'var(--space-xs) var(--space-md)', fontSize: '0.75rem', borderRadius: 'var(--radius-sm)' }}
         >
           {showSecretMode ? '🤫 ปิดโหมดความลับ' : '🤫 เปิดโหมดความลับ'}
         </button>
      </div>

      {/* Weekly Recaps */}
      <div className="animate-fade-in-up delay-200" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
        {weeklyRecaps.map((item, index) => (
          <div key={index} className="card" style={{ 
            background: 'rgba(30, 20, 50, 0.4)',
            borderLeft: `4px solid ${index === 0 ? 'var(--color-primary)' : 'var(--color-accent)'}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--color-primary-light)' }}>{item.date}</h3>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-success)' }}>Happiness: {item.trend}</span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>{item.summary}</p>
          </div>
        ))}
      </div>

      {/* Letter Section */}
      <div className="card animate-fade-in-up delay-300" style={{ marginTop: 'var(--space-2xl)', background: 'rgba(244, 114, 182, 0.05)', borderStyle: 'dashed' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: 'var(--space-md)', color: 'var(--color-accent-light)' }}>
          💌 จดหมายถึงคุณ (Letter to Him)
        </h3>
        <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--color-text-secondary)' }}>
          "เค้ารอนะ... รีบกลับมาพาไปกินปิ้งย่างด้วยล่ะ สู้ๆ กับการฝึกนะที่รัก"
        </p>
        <div style={{ marginTop: 'var(--space-md)', paddingTop: 'var(--space-md)', borderTop: '1px solid rgba(244, 114, 182, 0.1)', textAlign: 'right' }}>
           <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>— 15 เม.ย. 2026</span>
        </div>
      </div>

      {/* Privacy Note */}
      <div className="animate-fade-in-up delay-400" style={{ marginTop: 'var(--space-2xl)', textAlign: 'center' }}>
         <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', maxWidth: '280px', margin: '0 auto' }}>
           *จดหมายเล่านี้ AI จะไม่นำไปคุยต่อในแชท แต่จะเก็บไว้ให้คุณอ่านคนเดียวเท่านั้น
         </p>
      </div>
    </div>
  )
}
