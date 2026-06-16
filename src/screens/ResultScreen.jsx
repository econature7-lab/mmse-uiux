import { useEffect } from 'react'
import { useStorage } from '../hooks/useStorage'

export default function ResultScreen({ navigate, SCREENS, result }) {
  const [stats, setStats] = useStorage('stats', { totalGames: 0, streak: 0, lastPlay: null })

  useEffect(() => {
    if (!result) return
    const today = new Date().toDateString()
    setStats(prev => ({
      totalGames: prev.totalGames + 1,
      streak: prev.lastPlay !== today ? prev.streak + 1 : prev.streak,
      lastPlay: today,
    }))
  }, [])

  if (!result) { navigate(SCREENS.HOME); return null }

  const pct = Math.round((result.score / result.maxScore) * 100)
  const grade = pct >= 80 ? { label: '훌륭해요! 🌟', color: '#6DBE8A', bg: '#EDFAF3', msg: '정말 잘 하셨어요. 봄날처럼 환한 실력이에요!' }
    : pct >= 60 ? { label: '잘 하셨어요! 🌸', color: '#E8715A', bg: '#FFF0EC', msg: '멋지게 하셨어요! 조금만 더 하면 더 좋아져요.' }
    : pct >= 40 ? { label: '좋아지고 있어요 💐', color: '#FFAB76', bg: '#FFF5EC', msg: '꾸준히 하다 보면 금방 늘어요. 포기하지 마세요!' }
    : { label: '또 도전해봐요! 🌱', color: '#C4B5E8', bg: '#F5EFFF', msg: '처음엔 누구나 어렵답니다. 함께 해봐요!' }

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F2' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #FFBCCA, #FFB07A)',
        padding: '52px 24px 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: 160, height: 160, borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)', right: -30, top: -30,
        }} />
        <div style={{ fontSize: 56, marginBottom: 8 }}>🌸</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#5A2814' }}>활동 완료!</div>
        <div style={{ fontSize: 15, color: 'rgba(90,40,20,0.7)', marginTop: 4 }}>수고하셨어요</div>
      </div>

      <div style={{ padding: '0 20px', marginTop: -40 }}>
        {/* Score card */}
        <div style={{
          background: 'white',
          borderRadius: 24,
          padding: '28px 24px',
          boxShadow: '0 8px 32px rgba(232,113,90,0.14)',
          textAlign: 'center',
          marginBottom: 16,
        }}>
          {/* Circle score */}
          <div style={{
            width: 140, height: 140, borderRadius: '50%', margin: '0 auto 20px',
            background: `conic-gradient(${grade.color} ${pct * 3.6}deg, #FFE4D6 ${pct * 3.6}deg)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 6px 24px ${grade.color}40`,
          }}>
            <div style={{
              width: 108, height: 108, borderRadius: '50%', background: 'white',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ fontSize: 38, fontWeight: 900, color: grade.color, lineHeight: 1 }}>{pct}</div>
              <div style={{ fontSize: 14, color: '#B08878' }}>점</div>
            </div>
          </div>

          <div style={{
            display: 'inline-block',
            background: grade.bg,
            color: grade.color,
            fontWeight: 900, fontSize: 20,
            padding: '8px 20px', borderRadius: 30,
            marginBottom: 12,
          }}>{grade.label}</div>

          <div style={{ fontSize: 15, color: '#8B6F60', lineHeight: 1.6 }}>{grade.msg}</div>
        </div>

        {/* Stats */}
        <div style={{
          background: 'white', borderRadius: 20, padding: '20px 24px',
          boxShadow: '0 3px 14px rgba(0,0,0,0.06)', marginBottom: 20,
        }}>
          <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 14, color: '#3D2B1F' }}>📊 이번 기록</div>
          {[
            { label: '활동', value: result.gameName || '마음 활동' },
            { label: '정답', value: `${result.score}개 / ${result.maxScore}개` },
            { label: '소요 시간', value: result.time ? `${result.time}초` : '-' },
          ].map(item => (
            <div key={item.label} style={{
              display: 'flex', justifyContent: 'space-between',
              padding: '10px 0', borderBottom: '1px solid #FFF0EA',
            }}>
              <span style={{ color: '#8B6F60', fontSize: 15 }}>{item.label}</span>
              <span style={{ fontWeight: 800, fontSize: 15, color: '#3D2B1F' }}>{item.value}</span>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <button onClick={() => navigate(result.gameScreen || SCREENS.GAMES)} style={{
          width: '100%', background: 'linear-gradient(135deg, #E8715A, #FF9A8B)',
          color: 'white', borderRadius: 18, padding: '20px', fontSize: 20, fontWeight: 800,
          border: 'none', cursor: 'pointer', marginBottom: 12,
          boxShadow: '0 6px 20px rgba(232,113,90,0.35)',
        }}>🔄 다시 하기</button>

        <button onClick={() => navigate(SCREENS.GAMES)} style={{
          width: '100%', background: 'white', color: '#E8715A', borderRadius: 18,
          padding: '20px', fontSize: 20, fontWeight: 800,
          border: '3px solid #E8715A', cursor: 'pointer', marginBottom: 12,
        }}>🎮 다른 활동</button>

        <button onClick={() => navigate(SCREENS.HOME)} style={{
          width: '100%', background: 'transparent', color: '#B08878', borderRadius: 18,
          padding: '16px', fontSize: 17, fontWeight: 700,
          border: 'none', cursor: 'pointer',
        }}>🏠 홈으로</button>
      </div>

      <div style={{ height: 40 }} />
    </div>
  )
}
