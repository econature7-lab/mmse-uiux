import { useState, useEffect, useRef } from 'react'
import { useStorage } from '../hooks/useStorage'

const GREETINGS = [
  '오늘도 봄날처럼 화창하게 보내세요 🌸',
  '마음이 따뜻한 하루 되세요 ☀️',
  '오늘도 건강하고 즐거운 하루! 🌺',
  '꽃처럼 환하게 웃으세요 💐',
  '봄바람처럼 상쾌한 하루 되세요 🌿',
]

// ── 공용 스타일 ──────────────────────────────────
const shakeStyle = `
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-8px)}
    40%{transform:translateX(8px)}
    60%{transform:translateX(-6px)}
    80%{transform:translateX(6px)}
  }
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(20px) }
    to   { opacity:1; transform:translateY(0) }
  }
`

// ── 이름 입력 공용 컴포넌트 ──────────────────────
function NameInput({ value, onChange, onSubmit, placeholder = '예) 홍길동', shake }) {
  const ref = useRef(null)
  useEffect(() => { setTimeout(() => ref.current?.focus(), 300) }, [])
  return (
    <input
      ref={ref}
      value={value}
      onChange={e => onChange(e.target.value)}
      onKeyDown={e => e.key === 'Enter' && onSubmit()}
      placeholder={placeholder}
      maxLength={10}
      style={{
        width: '100%', boxSizing: 'border-box',
        fontSize: 28, fontWeight: 700, padding: '18px 20px',
        borderRadius: 18, border: '3px solid rgba(90,40,20,0.2)',
        background: 'rgba(255,255,255,0.95)', color: '#3D2B1F',
        outline: 'none', textAlign: 'center',
        fontFamily: "'Noto Sans KR', sans-serif",
        boxShadow: '0 4px 20px rgba(90,40,20,0.12)',
        animation: shake ? 'shake 0.4s ease' : 'none',
      }}
    />
  )
}

// ── 처음 방문: 이름 설정 전체화면 ────────────────
function NameSetupScreen({ onSave }) {
  const [name, setName] = useState('')
  const [shake, setShake] = useState(false)

  function handleSave() {
    if (!name.trim()) { setShake(true); setTimeout(() => setShake(false), 500); return }
    onSave(name.trim())
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 999,
      background: 'linear-gradient(160deg, #FFBCCA 0%, #FFB07A 100%)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '32px 28px',
    }}>
      <style>{shakeStyle}</style>

      <div style={{ fontSize: 72, marginBottom: 8, animation: 'fadeUp 0.6s ease' }}>🌸</div>
      <div style={{
        fontSize: 34, fontWeight: 900, color: '#5A2814',
        letterSpacing: 2, marginBottom: 6, textAlign: 'center',
        animation: 'fadeUp 0.6s ease 0.1s both',
      }}>마음봄날</div>
      <div style={{
        fontSize: 18, color: '#8B5E52', fontWeight: 500,
        marginBottom: 40, textAlign: 'center', lineHeight: 1.6,
        animation: 'fadeUp 0.6s ease 0.2s both',
      }}>
        처음 오셨군요! 반갑습니다 🌷<br />
        성함을 알려주시면 따뜻하게<br />인사드릴게요
      </div>

      <div style={{ width: '100%', maxWidth: 320, animation: 'fadeUp 0.6s ease 0.3s both' }}>
        <div style={{ fontSize: 16, color: '#5A2814', fontWeight: 700, marginBottom: 10 }}>성함 (이름)</div>
        <NameInput value={name} onChange={setName} onSubmit={handleSave} shake={shake} />
      </div>

      <button onClick={handleSave} style={{
        marginTop: 24, width: '100%', maxWidth: 320,
        background: '#E8715A', color: 'white',
        fontSize: 22, fontWeight: 900, letterSpacing: 1,
        padding: '20px 0', borderRadius: 18, border: 'none',
        cursor: 'pointer', boxShadow: '0 6px 24px rgba(232,113,90,0.4)',
        fontFamily: "'Noto Sans KR', sans-serif",
        animation: 'fadeUp 0.6s ease 0.4s both',
      }}>
        시작하기 🌸
      </button>

      <div style={{ marginTop: 16, fontSize: 13, color: '#A07060', animation: 'fadeUp 0.6s ease 0.5s both' }}>
        이름은 나중에 언제든지 바꿀 수 있어요
      </div>
    </div>
  )
}

// ── 이름 변경 팝업 (홈에서 ✏️ 탭) ────────────────
function NameEditPopup({ currentName, onSave, onClose }) {
  const [name, setName] = useState(currentName)
  const [shake, setShake] = useState(false)

  function handleSave() {
    if (!name.trim()) { setShake(true); setTimeout(() => setShake(false), 500); return }
    onSave(name.trim())
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(61,43,31,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <style>{shakeStyle}</style>
      <div style={{
        background: 'white', borderRadius: 28, padding: '32px 28px',
        width: '100%', maxWidth: 360,
        boxShadow: '0 20px 60px rgba(90,40,20,0.25)',
        animation: 'fadeUp 0.3s ease',
      }}>
        <div style={{ textAlign: 'center', fontSize: 40, marginBottom: 8 }}>✏️</div>
        <div style={{
          fontSize: 22, fontWeight: 900, color: '#3D2B1F',
          textAlign: 'center', marginBottom: 6,
        }}>이름 바꾸기</div>
        <div style={{
          fontSize: 14, color: '#8B6F60', textAlign: 'center', marginBottom: 24,
        }}>새로운 이름을 입력해 주세요</div>

        <NameInput value={name} onChange={setName} onSubmit={handleSave}
          placeholder={currentName} shake={shake} />

        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '16px 0', fontSize: 17, fontWeight: 700,
            background: 'white', color: '#8B6F60',
            border: '2px solid #FFD4C2', borderRadius: 14, cursor: 'pointer',
            fontFamily: "'Noto Sans KR', sans-serif",
          }}>취소</button>
          <button onClick={handleSave} style={{
            flex: 2, padding: '16px 0', fontSize: 17, fontWeight: 900,
            background: 'linear-gradient(135deg, #E8715A, #FF9A8B)',
            color: 'white', border: 'none', borderRadius: 14, cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(232,113,90,0.35)',
            fontFamily: "'Noto Sans KR', sans-serif",
          }}>저장하기 ✓</button>
        </div>
      </div>
    </div>
  )
}

// ── 메인 홈 화면 ────────────────────────────────
export default function HomeScreen({ navigate, SCREENS }) {
  const [profile, setProfile] = useStorage('profile', { name: '', level: 1 })
  const [stats]               = useStorage('stats', { totalGames: 0, streak: 0, lastPlay: null })
  const [greeting]            = useState(() => GREETINGS[Math.floor(Math.random() * GREETINGS.length)])
  const [today, setToday]     = useState('')
  const [mounted, setMounted] = useState(false)
  const [showEdit, setShowEdit] = useState(false)

  useEffect(() => {
    const d = new Date()
    const days = ['일', '월', '화', '수', '목', '금', '토']
    setToday(`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${days[d.getDay()]}요일`)
    setTimeout(() => setMounted(true), 60)
  }, [])

  function saveName(name) {
    setProfile(prev => ({ ...prev, name }))
    setShowEdit(false)
  }

  // 첫 방문 → 이름 설정 전체화면
  if (!profile.name) return <NameSetupScreen onSave={saveName} />

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F2', colorScheme: 'light' }}>

      {/* 이름 변경 팝업 */}
      {showEdit && (
        <NameEditPopup
          currentName={profile.name}
          onSave={saveName}
          onClose={() => setShowEdit(false)}
        />
      )}

      {/* ── 헤더 ── */}
      <div style={{
        background: 'linear-gradient(160deg, #FFBCCA 0%, #FFB07A 100%)',
        padding: '56px 24px 80px',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: 200, height: 200, borderRadius: '50%',
          background: 'rgba(255,255,255,0.14)', right: -50, top: -50, pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: 110, height: 110, borderRadius: '50%',
          background: 'rgba(255,255,255,0.10)', left: -30, bottom: 20, pointerEvents: 'none',
        }} />

        <div style={{
          position: 'relative', zIndex: 1,
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'scale(1)' : 'scale(0.95)',
          transition: 'opacity 0.5s ease, transform 0.5s ease',
        }}>
          {/* 브랜드 타이틀 */}
          <div style={{
            fontSize: 40, fontWeight: 900, color: '#5A2814',
            letterSpacing: 4, lineHeight: 1.1,
            textShadow: '0 2px 12px rgba(90,40,20,0.18)', marginBottom: 8,
          }}>🌸 마음봄날 🌸</div>

          {/* 꽃잎 구분선 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 12 }}>
            {['✿','✿','✿'].map((f, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {i > 0 && <div style={{ width: 40, height: 1.5, background: 'rgba(255,255,255,0.7)', borderRadius: 2 }} />}
                <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13 }}>{f}</span>
              </span>
            ))}
          </div>

          {/* 날짜 */}
          <div style={{ fontSize: 13, color: '#8B5E52', marginBottom: 8, fontWeight: 500 }}>
            🗓 {today}
          </div>

          {/* 인사말 + 이름 변경 버튼 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#5A2814', lineHeight: 1.3 }}>
              안녕하세요,<br />{profile.name}님! 🌸
            </div>
            <button
              onClick={() => setShowEdit(true)}
              title="이름 바꾸기"
              style={{
                background: 'rgba(255,255,255,0.5)',
                border: 'none', borderRadius: 12,
                width: 40, height: 40, fontSize: 18,
                cursor: 'pointer', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(90,40,20,0.10)',
                marginTop: 6,
              }}
            >✏️</button>
          </div>

          {/* 격언 카드 */}
          <div style={{
            background: 'rgba(255,255,255,0.92)', borderRadius: 16,
            padding: '12px 18px', fontSize: 14, color: '#5A2814', fontWeight: 500,
            backdropFilter: 'blur(8px)', boxShadow: '0 2px 12px rgba(90,40,20,0.10)',
          }}>
            🌷 {greeting}
          </div>
        </div>
      </div>

      {/* ── 통계 카드 ── */}
      <div style={{ padding: '0 20px', marginTop: -36, position: 'relative', zIndex: 2 }}>
        <div style={{
          background: 'white', borderRadius: 22, padding: '18px 20px',
          boxShadow: '0 8px 32px rgba(232,113,90,0.14)',
          display: 'flex', justifyContent: 'space-around',
        }}>
          {[
            { label: '총 활동', value: stats.totalGames,       icon: '🌺', color: '#E8715A' },
            { label: '연속',    value: `${stats.streak}일`,    icon: '🔥', color: '#FF8C42' },
            { label: '레벨',    value: `Lv.${profile.level}`, icon: '⭐', color: '#F4B942' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 26 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: s.color, lineHeight: 1.1 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: '#B08878' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 본문 ── */}
      <div style={{ padding: '22px 20px 40px' }}>

        {/* CTA */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 18, fontWeight: 900, marginBottom: 14, color: '#3D2B1F' }}>
            오늘의 마음 운동 🌿
          </div>
          <button onClick={() => navigate(SCREENS.GAMES)} style={{
            width: '100%', background: 'linear-gradient(135deg, #E8715A, #FF9A8B)',
            color: 'white', borderRadius: 20, padding: '20px 22px',
            textAlign: 'left', border: 'none', cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(232,113,90,0.32)',
            display: 'flex', alignItems: 'center', gap: 16,
          }}>
            <div style={{
              width: 60, height: 60, borderRadius: 16,
              background: 'rgba(255,255,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 32, flexShrink: 0,
            }}>🎮</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 20, fontWeight: 900 }}>두뇌 활동 게임</div>
              <div style={{ fontSize: 14, opacity: 0.9, marginTop: 3 }}>
                6가지 즐거운 활동으로 봄날을 시작해요
              </div>
            </div>
            <div style={{ fontSize: 22, opacity: 0.7 }}>›</div>
          </button>
        </div>

        {/* 메뉴 그리드 */}
        <div style={{ fontSize: 18, fontWeight: 900, marginBottom: 14, color: '#3D2B1F' }}>메뉴 🌷</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 22 }}>
          {[
            { icon: '🌼', label: '마음 상태\n확인하기', color: '#E8715A', bg: 'linear-gradient(135deg,#FFF0EC,#FFE4DC)', border: '#FFD4C2', screen: SCREENS.MMSE },
            { icon: '🌱', label: '내 정보\n& 진도',    color: '#6DBE8A', bg: 'linear-gradient(135deg,#EDFAF3,#D8F3E5)', border: '#C2EDD4', screen: SCREENS.PROFILE },
            { icon: '🤝', label: '보호자\n모드',        color: '#C4A0E0', bg: 'linear-gradient(135deg,#F5EFFF,#EDE3FF)', border: '#DDD0F7', screen: SCREENS.CAREGIVER },
            { icon: '🎯', label: '활동\n선택',          color: '#FF9A5C', bg: 'linear-gradient(135deg,#FFF5EB,#FFE9D4)', border: '#FFDCB8', screen: SCREENS.GAMES },
          ].map(item => (
            <button key={item.label} onClick={() => navigate(item.screen)} style={{
              background: item.bg, borderRadius: 20, padding: '20px 16px',
              textAlign: 'center', border: `2px solid ${item.border}`,
              cursor: 'pointer', boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
            }}>
              <div style={{ fontSize: 38, marginBottom: 8 }}>{item.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: item.color, whiteSpace: 'pre-line', lineHeight: 1.35 }}>
                {item.label}
              </div>
            </button>
          ))}
        </div>

        {/* 팁 카드 */}
        <div style={{
          background: 'linear-gradient(135deg,#FFFBF0,#FFF4E0)',
          borderRadius: 18, padding: '16px 18px',
          border: '2px solid #FFE4A0',
          display: 'flex', gap: 12, alignItems: 'flex-start',
        }}>
          <div style={{ fontSize: 24, flexShrink: 0 }}>🌟</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#A07820', marginBottom: 4 }}>마음봄날 TIP</div>
            <div style={{ fontSize: 14, color: '#7A5C20', lineHeight: 1.6 }}>
              매일 10~15분 활동이 마음을 건강하게 해줍니다. 오늘도 꽃처럼 환하게 시작해 보세요! 🌸
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
