import { useState, useRef } from 'react'
import { useStorage } from '../hooks/useStorage'

export default function ProfileScreen({ navigate, SCREENS }) {
  const [profile, setProfile] = useStorage('profile', { name: '', level: 1 })
  const [stats]               = useStorage('stats', { totalGames: 0, streak: 0, lastPlay: null })
  const [showEdit, setShowEdit] = useState(false)
  const [inputName, setInputName] = useState('')
  const [shake, setShake]         = useState(false)
  const inputRef = useRef(null)

  function openEdit() {
    setInputName(profile.name)
    setShowEdit(true)
    setTimeout(() => inputRef.current?.focus(), 200)
  }

  function saveName() {
    const trimmed = inputName.trim()
    if (!trimmed) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }
    setProfile(p => ({ ...p, name: trimmed }))
    setShowEdit(false)
  }

  const achievements = [
    { icon: '🌱', label: '첫 활동',   achieved: stats.totalGames >= 1 },
    { icon: '🌿', label: '10회 달성', achieved: stats.totalGames >= 10 },
    { icon: '🌸', label: '3일 연속',  achieved: stats.streak >= 3 },
    { icon: '🌺', label: '50회 달성', achieved: stats.totalGames >= 50 },
    { icon: '🌻', label: '7일 연속',  achieved: stats.streak >= 7 },
    { icon: '🌟', label: '100회 달성',achieved: stats.totalGames >= 100 },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F2' }}>

      {/* 이름 변경 모달 */}
      {showEdit && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(61,43,31,0.55)',
          zIndex: 100, display: 'flex', alignItems: 'center',
          justifyContent: 'center', padding: 24,
        }} onClick={e => e.target === e.currentTarget && setShowEdit(false)}>
          <style>{`
            @keyframes shake {
              0%,100%{transform:translateX(0)}
              20%{transform:translateX(-8px)}
              40%{transform:translateX(8px)}
              60%{transform:translateX(-6px)}
              80%{transform:translateX(6px)}
            }
            @keyframes popIn {
              from { opacity:0; transform:scale(0.9) }
              to   { opacity:1; transform:scale(1) }
            }
          `}</style>
          <div style={{
            background: 'white', borderRadius: 28, padding: '32px 28px',
            width: '100%', maxWidth: 360,
            boxShadow: '0 20px 60px rgba(90,40,20,0.25)',
            animation: 'popIn 0.25s ease',
          }}>
            <div style={{ textAlign: 'center', fontSize: 42, marginBottom: 8 }}>✏️</div>
            <div style={{
              fontSize: 22, fontWeight: 900, color: '#3D2B1F',
              textAlign: 'center', marginBottom: 4,
            }}>이름 바꾸기</div>
            <div style={{
              fontSize: 14, color: '#8B6F60',
              textAlign: 'center', marginBottom: 24,
            }}>
              현재 이름: <strong style={{ color: '#E8715A' }}>{profile.name}</strong>
            </div>

            {/* 입력창 */}
            <input
              ref={inputRef}
              value={inputName}
              onChange={e => setInputName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && saveName()}
              placeholder="새 이름을 입력하세요"
              maxLength={10}
              style={{
                width: '100%', boxSizing: 'border-box',
                fontSize: 26, fontWeight: 700,
                padding: '18px 20px', borderRadius: 16,
                border: '3px solid #FFD4C2',
                background: '#FFF8F2', color: '#3D2B1F',
                outline: 'none', textAlign: 'center',
                fontFamily: "'Noto Sans KR', sans-serif",
                animation: shake ? 'shake 0.4s ease' : 'none',
              }}
            />

            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button onClick={() => setShowEdit(false)} style={{
                flex: 1, padding: '16px 0', fontSize: 16, fontWeight: 700,
                background: 'white', color: '#8B6F60',
                border: '2px solid #FFD4C2', borderRadius: 14,
                cursor: 'pointer', fontFamily: "'Noto Sans KR', sans-serif",
              }}>취소</button>
              <button onClick={saveName} style={{
                flex: 2, padding: '16px 0', fontSize: 17, fontWeight: 900,
                background: 'linear-gradient(135deg, #E8715A, #FF9A8B)',
                color: 'white', border: 'none', borderRadius: 14,
                cursor: 'pointer', boxShadow: '0 4px 16px rgba(232,113,90,0.35)',
                fontFamily: "'Noto Sans KR', sans-serif",
              }}>저장하기 ✓</button>
            </div>
          </div>
        </div>
      )}

      {/* ── 헤더 ── */}
      <div style={{
        background: 'linear-gradient(135deg, #FFBCCA, #FFB07A)',
        padding: '52px 24px 28px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: 120, height: 120, borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)', right: -20, top: -20,
        }} />
        <button onClick={() => navigate(SCREENS.HOME)} style={{
          background: 'rgba(255,255,255,0.4)', color: '#5A2814', border: 'none',
          borderRadius: 12, padding: '8px 16px', fontSize: 15, fontWeight: 700,
          marginBottom: 16, cursor: 'pointer',
        }}>← 홈</button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 68, height: 68, borderRadius: '50%',
            background: 'rgba(255,255,255,0.35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34,
          }}>🌸</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: '#5A2814' }}>{profile.name}님</div>
            <div style={{ fontSize: 13, color: 'rgba(90,40,20,0.75)' }}>레벨 {profile.level}</div>
          </div>
          <button onClick={openEdit} style={{
            background: 'rgba(255,255,255,0.45)', color: '#5A2814', border: 'none',
            borderRadius: 14, padding: '10px 18px', fontSize: 15, cursor: 'pointer',
            fontWeight: 800, boxShadow: '0 2px 8px rgba(90,40,20,0.1)',
          }}>✏️ 이름 바꾸기</button>
        </div>
      </div>

      <div style={{ padding: 20 }}>

        {/* 이름 변경 안내 카드 */}
        <button onClick={openEdit} style={{
          width: '100%', marginBottom: 16,
          background: 'linear-gradient(135deg, #FFF5F8, #FFE8EF)',
          border: '2px solid #FFD4C2', borderRadius: 20,
          padding: '18px 20px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
          boxShadow: '0 2px 10px rgba(232,113,90,0.1)',
        }}>
          <div style={{
            width: 50, height: 50, borderRadius: 14,
            background: '#E8715A',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, flexShrink: 0,
          }}>✏️</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 900, color: '#3D2B1F', marginBottom: 3 }}>
              이름 바꾸기
            </div>
            <div style={{ fontSize: 13, color: '#8B6F60' }}>
              현재: <strong style={{ color: '#E8715A' }}>{profile.name}</strong> · 탭하면 바꿀 수 있어요
            </div>
          </div>
          <div style={{ fontSize: 22, color: '#E8715A', opacity: 0.7 }}>›</div>
        </button>

        {/* 통계 */}
        <div style={{
          background: 'white', borderRadius: 20, padding: 20,
          boxShadow: '0 3px 14px rgba(0,0,0,0.06)', marginBottom: 16,
        }}>
          <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 14, color: '#3D2B1F' }}>📊 나의 기록</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {[
              { label: '총 활동',  value: stats.totalGames,       icon: '🌺', color: '#E8715A' },
              { label: '연속 일수', value: `${stats.streak}일`,    icon: '🔥', color: '#FF9A5C' },
              { label: '내 레벨',  value: `Lv.${profile.level}`, icon: '⭐', color: '#F4B942' },
            ].map(s => (
              <div key={s.label} style={{
                background: s.color + '18', borderRadius: 14, padding: '14px 8px', textAlign: 'center',
              }}>
                <div style={{ fontSize: 24 }}>{s.icon}</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: '#8B6F60', marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 업적 */}
        <div style={{
          background: 'white', borderRadius: 20, padding: 20,
          boxShadow: '0 3px 14px rgba(0,0,0,0.06)',
        }}>
          <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 14, color: '#3D2B1F' }}>🏅 나의 꽃 컬렉션</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {achievements.map(a => (
              <div key={a.label} style={{
                borderRadius: 14, padding: '14px 8px', textAlign: 'center',
                background: a.achieved ? '#FFF5EC' : '#F8F6F4',
                opacity: a.achieved ? 1 : 0.35,
                border: a.achieved ? '2px solid #FFD4A0' : '2px solid #E0D8D4',
                transition: 'all 0.3s',
              }}>
                <div style={{ fontSize: 28 }}>{a.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, marginTop: 4, color: '#6B4A20' }}>{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ height: 40 }} />
    </div>
  )
}
