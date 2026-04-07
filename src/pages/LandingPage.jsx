import { useNavigate } from 'react-router-dom'
import { useLiff } from '../hooks/useLiff.jsx'

export default function LandingPage() {
  const navigate = useNavigate()
  const { isReady, isLoggedIn, profile, login } = useLiff()

  const handleStart = () => {
    if (!isLoggedIn) {
      login()
      return
    }
    navigate('/onboarding')
  }

  const spotsLeft = 12

  return (
    <div className="page" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      textAlign: 'center', 
      gap: 'var(--space-2xl)',
      paddingTop: 'var(--space-3xl)'
    }}>

      {/* Hero Section */}
      <div className="animate-fade-in-up">
        {/* Animated Heart */}
        <div className="animate-heartbeat" style={{ fontSize: '4rem', filter: 'drop-shadow(0 0 15px rgba(244, 114, 182, 0.4))', marginBottom: 'var(--space-lg)' }}>
          💜
        </div>
        
        <h1 style={{
          fontSize: '2.25rem',
          lineHeight: '1.25',
          background: 'linear-gradient(135deg, #f1e8ff 0%, #a78bfa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: 'var(--space-md)',
          padding: '0 var(--space-md)'
        }}>
          เพราะ 2 ปีที่ห่างกัน... <br />
          ไม่ควรมีใครต้องเหงาคนเดียว
        </h1>
        
        <p style={{ fontSize: '1.1rem', color: 'var(--color-text-secondary)', maxWidth: '300px', margin: '0 auto var(--space-xl)' }}>
          "สร้าง AI ตัวแทนคุณใน 5 นาที" <br />
          ให้คุณดูแลคนสำคัญแม้ในวันที่ต้องห่างไกล 🪖
        </p>
      </div>

      {/* Founder Video/Image Section Placeholder */}
      <div className="animate-fade-in-up delay-100 card" style={{
        width: '100%',
        height: '200px',
        maxWidth: '340px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'rgba(26, 16, 37, 0.6)',
        border: '1px solid rgba(139, 92, 246, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          Founder (IG: @founder) <br />
          เตรียมเข้ากรม 3 พ.ค. นี้
        </div>
        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          background: 'rgba(139, 92, 246, 0.2)',
          padding: '4px 8px',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.7rem',
          backdropFilter: 'blur(5px)'
        }}>
          Founder’s Note ✍️
        </div>
      </div>

      {/* Social Proof */}
      <div className="animate-fade-in-up delay-200" style={{
        background: 'rgba(244, 114, 182, 0.1)',
        padding: 'var(--space-sm) var(--space-xl)',
        borderRadius: 'var(--radius-full)',
        border: '1px solid rgba(244, 114, 182, 0.2)'
      }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-accent-light)', fontWeight: 500 }}>
          ⚡ เหลือสิทธิ์ฟรีอีก {spotsLeft} คู่สุดท้าย
        </p>
      </div>

      {/* CTA Button */}
      <div className="animate-fade-in-up delay-300" style={{ width: '100%', maxWidth: '340px' }}>
        <button
          id="btn-start"
          className="btn btn-primary animate-pulse-glow"
          onClick={handleStart}
          disabled={!isReady}
          style={{ 
            width: '100%', 
            padding: 'var(--space-md) var(--space-xl)', 
            fontSize: '1.1rem',
            background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)'
          }}
        >
          {!isReady ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <span className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} />
              กำลังเตรียมความพร้อม...
            </span>
          ) : (
            'เริ่มสร้างตัวแทนใจของคุณ (ฟรี)'
          )}
        </button>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 'var(--space-md)' }}>
          *จองสิทธิ์เพียง 80 คู่แรกเท่านั้น
        </p>
      </div>

      {/* Footer / Profile */}
      {isLoggedIn && profile && (
        <div className="animate-fade-in-up delay-400" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <img
            src={profile.pictureUrl}
            alt={profile.displayName}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--color-primary-light)',
            }}
          />
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            เข้าสู่ระบบโดย {profile.displayName}
          </p>
        </div>
      )}

      <div style={{ marginTop: 'auto', padding: 'var(--space-xl) 0' }}>
         <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', opacity: 0.5 }}>
           minimalist • emotional • mobile-first
         </p>
      </div>
    </div>
  )
}
