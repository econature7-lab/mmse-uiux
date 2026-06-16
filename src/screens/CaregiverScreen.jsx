import { useState } from 'react'
import { useStorage } from '../hooks/useStorage'

const PIN = '1234'

export default function CaregiverScreen({ navigate, SCREENS }) {
  const [unlocked, setUnlocked] = useState(false)
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)
  const [stats] = useStorage('stats', { totalGames: 0, streak: 0, lastPlay: null })
  const [profile] = useStorage('profile', { name: '사용자', level: 1 })

  if (!unlocked) {
    return (
      <div style={{ minHeight: '100vh', background: '#FFF8F2', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: '100%', background: 'linear-gradient(135deg, #FFBCCA, #FFB07A)',
          padding: '52px 24px 32px', textAlign: 'center', marginBottom: 36,
        }}>
          <div style={{ fontSize: 52, marginBottom: 10 }}>🤝</div>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#5A2814' }}>보호자 모드</div>
          <div style={{ fontSize: 14, color: 'rgba(90,40,20,0.75)', marginTop: 4 }}>
            비밀번호를 입력해 주세요
          </div>
        </div>

        <button onClick={() => navigate(SCREENS.HOME)} style={{
          position: 'absolute', top: 56, left: 24,
          background: 'rgba(255,255,255,0.4)', color: '#5A2814', border: 'none',
          borderRadius: 12, padding: '8px 16px', fontSize: 14, cursor: 'pointer', fontWeight: 700,
        }}>← 홈</button>

        {/* PIN dots */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 8 }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{
              width: 54, height: 54, borderRadius: 16,
              background: input.length > i ? 'linear-gradient(135deg, #E8715A, #FF9A8B)' : 'white',
              border: `3px solid ${error ? '#E8715A' : input.length > i ? '#E8715A' : '#FFD4C2'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, color: 'white',
              boxShadow: input.length > i ? '0 4px 12px rgba(232,113,90,0.3)' : '0 2px 8px rgba(0,0,0,0.06)',
              transition: 'all 0.2s',
            }}>
              {input.length > i ? '●' : ''}
            </div>
          ))}
        </div>

        {error && (
          <div style={{ color: '#E8715A', fontWeight: 700, marginBottom: 4, fontSize: 15 }}>
            ❌ 비밀번호가 맞지 않아요
          </div>
        )}

        <div style={{ fontSize: 12, color: '#B08878', marginBottom: 24 }}>기본 비밀번호: 1234</div>

        {/* Numpad */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, width: '100%', maxWidth: 300, padding: '0 20px' }}>
          {['1','2','3','4','5','6','7','8','9','','0','⌫'].map((d, i) => (
            <button key={i} disabled={!d} onClick={() => {
              if (d === '⌫') { setInput(p => p.slice(0,-1)); return }
              if (input.length >= 4) return
              const next = input + d
              setInput(next)
              if (next.length === 4) {
                setTimeout(() => {
                  if (next === PIN) { setUnlocked(true); setError(false) }
                  else { setError(true); setInput(''); setTimeout(() => setError(false), 1500) }
                }, 200)
              }
            }} style={{
              height: 70, background: d ? 'white' : 'transparent',
              border: d ? '2px solid #FFD4C2' : 'none',
              borderRadius: 16, fontSize: 26, fontWeight: 700,
              cursor: d ? 'pointer' : 'default',
              color: '#3D2B1F',
              boxShadow: d ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
            }}>{d}</button>
          ))}
        </div>
      </div>
    )
  }

  const weekDays = ['월','화','수','목','금','토','일']
  const activityData = weekDays.map(d => ({ day: d, games: Math.floor(Math.random() * 5) }))

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F2' }}>
      <div style={{
        background: 'linear-gradient(135deg, #FFBCCA, #FFB07A)',
        padding: '52px 24px 28px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', width: 130, height: 130, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', right: -20, top: -20 }} />
        <button onClick={() => navigate(SCREENS.HOME)} style={{
          background: 'rgba(255,255,255,0.4)', color: '#5A2814', border: 'none',
          borderRadius: 12, padding: '8px 16px', fontSize: 15, fontWeight: 700,
          marginBottom: 16, cursor: 'pointer',
        }}>← 홈</button>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#5A2814' }}>보호자 모드 🤝</div>
        <div style={{ fontSize: 13, color: 'rgba(90,40,20,0.75)', marginTop: 4 }}>
          {profile.name}님의 마음봄날 활동 현황
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
          {[
            { icon: '🌺', label: '이번 주 활동', value: Math.min(stats.totalGames, 14), unit: '회', color: '#E8715A', bg: '#FFF0EC' },
            { icon: '🔥', label: '연속 참여', value: stats.streak, unit: '일', color: '#FF9A5C', bg: '#FFF5EC' },
            { icon: '📅', label: '누적 활동일', value: Math.min(stats.totalGames, 30), unit: '일', color: '#6DBE8A', bg: '#EDFAF3' },
            { icon: '⭐', label: '평균 점수', value: 72, unit: '점', color: '#F4B942', bg: '#FFFBEC' },
          ].map(s => (
            <div key={s.label} style={{
              background: s.bg, borderRadius: 16, padding: '16px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)', border: `2px solid ${s.color}30`,
            }}>
              <div style={{ fontSize: 26, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: s.color }}>
                {s.value}<span style={{ fontSize: 13 }}>{s.unit}</span>
              </div>
              <div style={{ fontSize: 12, color: '#8B6F60' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Weekly chart */}
        <div style={{
          background: 'white', borderRadius: 20, padding: '20px',
          boxShadow: '0 3px 14px rgba(0,0,0,0.06)', marginBottom: 16,
        }}>
          <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 14, color: '#3D2B1F' }}>📈 이번 주 활동</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 100 }}>
            {activityData.map(d => (
              <div key={d.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                <div style={{
                  width: '100%',
                  background: d.games > 0 ? 'linear-gradient(180deg, #FFB7C5, #E8715A)' : '#FFE4D6',
                  borderRadius: 8,
                  height: `${Math.max(d.games * 18, 8)}px`,
                  minHeight: 8, transition: 'height 0.4s ease',
                }} />
                <div style={{ fontSize: 11, color: '#8B6F60' }}>{d.day}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <div style={{
          background: '#FFFBF0', borderRadius: 16, padding: '16px 18px',
          border: '2px solid #FFE4A0',
        }}>
          <div style={{ fontSize: 14, color: '#A07820', fontWeight: 800, marginBottom: 6 }}>🔐 보호자 비밀번호</div>
          <div style={{ fontSize: 13, color: '#7A5C20', lineHeight: 1.6 }}>
            기본 비밀번호는 1234입니다. 필요하시면 앱 설정에서 변경할 수 있어요.
          </div>
        </div>
      </div>
      <div style={{ height: 40 }} />
    </div>
  )
}
