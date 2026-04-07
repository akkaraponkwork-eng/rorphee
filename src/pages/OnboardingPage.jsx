import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLiff } from '../hooks/useLiff.jsx'
import { api } from '../services/api.js'

const STEPS = [
  { id: 'couples', title: 'ข้อมูลคู่รัก', emoji: '👩‍❤️‍👨' },
  { id: 'personality', title: 'สอนสำนวน AI', emoji: '✨' },
  { id: 'memories', title: 'ฝากความทรงจำ', emoji: '🧠' },
  { id: 'chat-upload', title: 'อัปโหลดแชท', emoji: '💬' },
  { id: 'milestone', title: 'Milestone', emoji: '🪖' },
]

export default function OnboardingPage() {
  const navigate = useNavigate()
  const { profile } = useLiff()
  const [step, setStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    nickname: '',
    partnerNickname: '',
    pronouns: 'เค้า/เธอ',
    traits: '',
    catchphrases: '',
    toneStyle: 'อบอุ่น น่ารัก',
    emojiStyle: '💜🥺✨',
    coreFacts: '',
    anniversary: '',
    chatFile: null,
    extractedStyle: null,
    enlistDate: '',
    firstLeaveDate: '',
    dischargeDate: '',
  })

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1)
  }

  const handlePrev = () => {
    if (step > 0) setStep(step - 1)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      await api.createProfile({
        line_uid: profile?.userId || 'dev-user',
        nickname: formData.nickname,
        partner_nickname: formData.partnerNickname,
        pronouns: formData.pronouns,
        traits: formData.traits,
        catchphrases: formData.catchphrases,
        tone_style: formData.toneStyle,
        emoji_style: formData.emojiStyle,
        core_facts: formData.coreFacts,
        anniversary: formData.anniversary,
        enlist_date: formData.enlistDate,
        first_leave_date: formData.firstLeaveDate,
        discharge_date: formData.dischargeDate,
      })
      navigate('/dashboard')
    } catch (err) {
      console.error('Onboarding failed:', err)
      alert('เกิดข้อผิดพลาด กรุณาลองใหม่')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      updateField('chatFile', file)
      // Mock loading state with sweet message
      const loadingMessages = ["กำลังเตรียมความคิดถึงให้คุณ...", "กำลังเรียนรู้วิธีบอกรักของคุณ...", "สกัดสำนวนที่อบอุ่นที่สุด..."]
      alert(loadingMessages[Math.floor(Math.random() * loadingMessages.length)])
      
      setTimeout(() => {
        updateField('extractedStyle', {
          sample: 'จ๊ะ, น้า, อิอิ, 555+',
          tone: 'ขี้เล่น อบอุ่น ชอบส่งสติกเกอร์',
        })
      }, 2000)
    }
  }

  return (
    <div className="page" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-3xl)' }}>
      {/* Header */}
      <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: 'var(--space-xs)', background: 'linear-gradient(135deg, #f1e8ff 0%, #a78bfa 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          ตั้งค่า AI ตัวแทนใจ 💜
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>"สร้างตัวแทนคุณใน 5 นาที"</p>
      </div>

      {/* Progress Stepper */}
      <div className="animate-fade-in-up delay-100" style={{ marginBottom: 'var(--space-xl)', display: 'flex', justifyContent: 'center', gap: 'var(--space-sm)' }}>
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: 'var(--radius-full)',
              background: i === step ? 'var(--color-primary)' : 'rgba(139, 92, 246, 0.2)',
              boxShadow: i === step ? '0 0 10px var(--color-primary-glow)' : 'none',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Title of current step */}
      <div className="animate-fade-in-up delay-100" style={{ textAlign: 'center', marginBottom: 'var(--space-md)' }}>
         <h2 style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)' }}>
           {STEPS[step].emoji} {STEPS[step].title}
         </h2>
      </div>

      {/* Step Content */}
      <div className="card animate-fade-in-up delay-200" style={{ marginBottom: 'var(--space-xl)', background: 'rgba(30, 20, 50, 0.4)', borderColor: 'rgba(139, 92, 246, 0.1)' }}>
        {step === 0 && (
          <StepCouples formData={formData} updateField={updateField} />
        )}
        {step === 1 && (
          <StepPersonality formData={formData} updateField={updateField} />
        )}
        {step === 2 && (
          <StepMemories formData={formData} updateField={updateField} />
        )}
        {step === 3 && (
          <StepChatUpload
            formData={formData}
            updateField={updateField}
            onFileUpload={handleFileUpload}
          />
        )}
        {step === 4 && (
          <StepMilestone formData={formData} updateField={updateField} />
        )}
      </div>

      {/* Bottom Nav */}
      <div className="animate-fade-in-up delay-300" style={{ display: 'flex', gap: 'var(--space-md)' }}>
        {step > 0 && (
          <button
            id="btn-prev"
            className="btn btn-outline"
            onClick={handlePrev}
            style={{ flex: 1, borderRadius: 'var(--radius-md)' }}
          >
            ← กลับ
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button
            id="btn-next"
            className="btn btn-primary"
            onClick={handleNext}
            style={{ flex: 2, borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)' }}
          >
            ไปต่อ →
          </button>
        ) : (
          <button
            id="btn-submit"
            className="btn btn-accent"
            onClick={handleSubmit}
            disabled={isSubmitting}
            style={{ flex: 2, borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%)' }}
          >
            {isSubmitting ? (
              <span className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }} />
            ) : (
              '✨ เริ่มใช้งานได้เลย'
            )}
          </button>
        )}
      </div>
    </div>
  )
}

/* ===== Step Components ===== */

function StepCouples({ formData, updateField }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <div>
        <label className="label">ชื่อของคุณ (ที่แฟนเรียก)</label>
        <input
          id="input-nickname"
          className="input-field"
          placeholder="เช่น มาร์ค, เปา"
          value={formData.nickname}
          onChange={e => updateField('nickname', e.target.value)}
        />
      </div>
      <div>
        <label className="label">ชื่อแฟน</label>
        <input
          id="input-partner-nickname"
          className="input-field"
          placeholder="เช่น แพรรี่, อ้วน"
          value={formData.partnerNickname}
          onChange={e => updateField('partnerNickname', e.target.value)}
        />
      </div>
      <div>
        <label className="label">สรรพนามที่ใช้เรียกกัน</label>
        <input
          id="input-pronouns"
          className="input-field"
          placeholder="เช่น เค้า/เธอ, นาย/แก, พ่อ/แม่"
          value={formData.pronouns}
          onChange={e => updateField('pronouns', e.target.value)}
        />
      </div>
    </div>
  )
}

function StepPersonality({ formData, updateField }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <div>
        <label className="label">สไตล์การคุย</label>
        <select
          id="select-tone"
          className="input-field"
          value={formData.toneStyle}
          onChange={e => updateField('toneStyle', e.target.value)}
        >
          <option value="อบอุ่น น่ารัก">อบอุ่น น่ารัก 🥰</option>
          <option value="กวนๆ ขี้เล่น">กวนๆ ขี้เล่น 😏</option>
          <option value="นุ่มนวล มุ้งมิ้ง">นุ่มนวล มุ้งมิ้ง 🥺</option>
          <option value="เท่ๆ สุขุม">เท่ๆ สุขุม 😎</option>
        </select>
      </div>
      <div>
        <label className="label">คำติดปาก (5-10 คำ)</label>
        <textarea
          id="input-catchphrases"
          className="input-field"
          rows={3}
          placeholder='เช่น "จ๊ะ", "อิอิ", "เออน่า", "คิดถึงมั้ย"'
          value={formData.catchphrases}
          onChange={e => updateField('catchphrases', e.target.value)}
          style={{ resize: 'none' }}
        />
      </div>
      <div>
        <label className="label">Emoji ที่ใช้บ่อย</label>
        <input
          id="input-emoji"
          className="input-field"
          placeholder="เช่น 💜✨🫶🥹😏"
          value={formData.emojiStyle}
          onChange={e => updateField('emojiStyle', e.target.value)}
        />
      </div>
    </div>
  )
}

function StepMemories({ formData, updateField }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <div>
        <label className="label">วันครบรอบ</label>
        <input
          className="input-field"
          type="date"
          value={formData.anniversary}
          onChange={e => updateField('anniversary', e.target.value)}
        />
      </div>
      <div>
        <label className="label">เรื่องที่เราชอบคุยกัน / ความทรงจำหลัก</label>
        <textarea
          className="input-field"
          rows={4}
          placeholder="เช่น ชอบคุยเรื่องไปเที่ยวญี่ปุ่นด้วยกัน, เรื่องแมวที่บ้าน, สถานที่เดทแรก..."
          value={formData.coreFacts}
          onChange={e => updateField('coreFacts', e.target.value)}
          style={{ resize: 'none' }}
        />
      </div>
      <div>
        <label className="label">สิ่งที่แฟนไม่ชอบ / แพ้ (ห้ามพูดถึง!)</label>
        <input
          className="input-field"
          placeholder="เช่น แมลงสาบ, อาหารเผ็ด, การโกหก"
          onChange={e => { /* Optional field */ }}
        />
      </div>
    </div>
  )
}

function StepChatUpload({ formData, onFileUpload }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', textAlign: 'center' }}>
      <p style={{ fontSize: '0.85rem' }}>อัปโหลดไฟล์ .txt จาก LINE เพื่อให้ AI เรียนรู้สำนวนคุณได้แม่นยำที่สุด</p>
      <label
        htmlFor="chat-file-onboarding"
        style={{
          padding: 'var(--space-2xl)',
          border: '2px dashed rgba(139, 92, 246, 0.2)',
          borderRadius: 'var(--radius-lg)',
          cursor: 'pointer',
          background: formData.chatFile ? 'rgba(139, 92, 246, 0.05)' : 'transparent',
        }}
      >
        <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-sm)' }}>
          {formData.chatFile ? '📄' : '📤'}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          {formData.chatFile ? formData.chatFile.name : 'กดเพื่อเลือกไฟล์ .txt'}
        </p>
        <input id="chat-file-onboarding" type="file" accept=".txt" style={{ display: 'none' }} onChange={onFileUpload} />
      </label>
      
      {formData.extractedStyle && (
        <div className="animate-fade-in-up" style={{ textAlign: 'left', padding: 'var(--space-sm)', background: 'rgba(52, 211, 153, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(52, 211, 153, 0.2)' }}>
           <p style={{ fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 600 }}>✨ AI วิเคราห์สำนวนเสร็จแล้ว!</p>
        </div>
      )}
    </div>
  )
}

function StepMilestone({ formData, updateField }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <div>
        <label className="label">วันที่เข้ากรม</label>
        <input
          className="input-field"
          type="date"
          value={formData.enlistDate}
          onChange={e => updateField('enlistDate', e.target.value)}
        />
      </div>
      <div>
        <label className="label">วันลาพักครั้งแรก (ถ้าทราบ)</label>
        <input
          className="input-field"
          type="date"
          value={formData.firstLeaveDate}
          onChange={e => updateField('firstLeaveDate', e.target.value)}
        />
      </div>
      <div>
        <label className="label">วันที่ปลดประจำการ</label>
        <input
          className="input-field"
          type="date"
          value={formData.dischargeDate}
          onChange={e => updateField('dischargeDate', e.target.value)}
        />
      </div>
    </div>
  )
}


