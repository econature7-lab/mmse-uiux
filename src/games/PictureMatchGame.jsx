import { useState, useEffect } from 'react'

const ITEMS = [
  { emoji: '🍎', name: '사과', choices: ['사과', '배', '딸기', '포도'] },
  { emoji: '🐕', name: '강아지', choices: ['고양이', '강아지', '토끼', '새'] },
  { emoji: '🚗', name: '자동차', choices: ['자전거', '버스', '자동차', '기차'] },
  { emoji: '✈️', name: '비행기', choices: ['배', '헬리콥터', '비행기', '로켓'] },
  { emoji: '🌸', name: '꽃', choices: ['꽃', '나무', '풀', '잎'] },
  { emoji: '📚', name: '책', choices: ['공책', '책', '신문', '잡지'] },
  { emoji: '⌚', name: '시계', choices: ['시계', '반지', '목걸이', '안경'] },
  { emoji: '🎸', name: '기타', choices: ['피아노', '바이올린', '기타', '드럼'] },
  { emoji: '🏀', name: '농구공', choices: ['야구공', '축구공', '농구공', '테니스공'] },
  { emoji: '🌙', name: '달', choices: ['해', '별', '달', '구름'] },
  { emoji: '🍕', name: '피자', choices: ['피자', '햄버거', '떡볶이', '라면'] },
  { emoji: '🦁', name: '사자', choices: ['호랑이', '사자', '곰', '코끼리'] },
]

export default function PictureMatchGame({ navigate, SCREENS }) {
  const [started, setStarted] = useState(false)
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [timeLeft, setTimeLeft] = useState(20)
  const [shuffled] = useState(() => [...ITEMS].sort(() => Math.random() - 0.5))
  const [bigShow, setBigShow] = useState(false)

  const q = shuffled[idx]

  useEffect(() => {
    if (!started || feedback !== null) return
    const t = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(t)
          handleAnswer(null)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [started, idx, feedback])

  const handleAnswer = (ans) => {
    const correct = ans === q.name
    setFeedback({ correct, answer: q.name })
    if (correct) setScore(s => s + 1)

    setTimeout(() => {
      const next = idx + 1
      if (next >= shuffled.length) {
        navigate(SCREENS.RESULT, {
          gameName: '그림 맞추기',
          score: correct ? score + 1 : score,
          maxScore: shuffled.length,
          gameScreen: SCREENS.GAME_PICTURE,
        })
      } else {
        setIdx(next)
        setFeedback(null)
        setTimeLeft(20)
      }
    }, 1200)
  }

  if (!started) {
    return (
      <div className="screen">
        <div className="game-header">
          <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
          <div className="title-medium">그림 맞추기 🖼️</div>
        </div>
        <div style={{ background: 'white', borderRadius: 24, padding: 28, marginBottom: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
            {ITEMS.slice(0, 8).map(item => (
              <div key={item.name} style={{ fontSize: 40, textAlign: 'center' }}>{item.emoji}</div>
            ))}
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>게임 방법</div>
          <div style={{ fontSize: 16, lineHeight: 1.8, color: '#374151' }}>
            • 그림을 보고 이름을 맞추세요<br/>
            • 20초 안에 답을 선택해야 해요<br/>
            • 총 {ITEMS.length}문제입니다
          </div>
        </div>
        <button onClick={() => setStarted(true)} style={{
          width: '100%', background: 'linear-gradient(135deg, #fc4a1a, #f7b733)',
          color: 'white', borderRadius: 18, padding: '22px', fontSize: 22,
          fontWeight: 900, border: 'none', cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(252,74,26,0.4)',
        }}>게임 시작! 🖼️</button>
      </div>
    )
  }

  const timerColor = timeLeft <= 5 ? '#E74C3C' : timeLeft <= 10 ? '#F39C12' : '#28A745'

  return (
    <div className="screen">
      <div className="game-header">
        <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>그림 맞추기 🖼️</div>
        </div>
        <div className="score-badge">{score}/{shuffled.length}</div>
      </div>

      <div className="progress-bar" style={{ marginBottom: 16 }}>
        <div className="progress-fill" style={{ width: `${(idx / shuffled.length) * 100}%` }} />
      </div>

      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: timerColor + '20', borderRadius: 20, padding: '6px 16px',
        }}>
          <span>⏱️</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: timerColor }}>{timeLeft}초</span>
        </div>
      </div>

      {/* Picture */}
      <button
        onClick={() => setBigShow(true)}
        style={{
          background: feedback
            ? feedback.correct ? '#28A74520' : '#FFE8E820'
            : 'linear-gradient(135deg, #fc4a1a15, #f7b73320)',
          borderRadius: 24, padding: '32px',
          textAlign: 'center', marginBottom: 16, width: '100%',
          border: feedback
            ? `3px solid ${feedback.correct ? '#28A745' : '#E74C3C'}`
            : '3px solid #f7b73340',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
        }}
      >
        <div style={{ fontSize: 100 }}>{q.emoji}</div>
        <div style={{ fontSize: 14, color: '#9CA3AF', marginTop: 8 }}>
          🔍 크게 보려면 탭하세요
        </div>
        {feedback && (
          <div style={{ fontSize: 22, fontWeight: 900, color: feedback.correct ? '#28A745' : '#E74C3C', marginTop: 8 }}>
            {feedback.correct ? '✅ 정답!' : `❌ 정답: ${feedback.answer}`}
          </div>
        )}
      </button>

      <div style={{ fontSize: 20, fontWeight: 800, textAlign: 'center', marginBottom: 16 }}>
        이 그림의 이름은?
      </div>

      {/* Choices */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {q.choices.map(c => (
          <button key={c} onClick={() => !feedback && handleAnswer(c)} style={{
            background: feedback
              ? c === q.name ? '#28A74520' : '#F8F9FA'
              : 'white',
            border: feedback
              ? c === q.name ? '3px solid #28A745' : '3px solid #E0E7FF'
              : '3px solid #E0E7FF',
            borderRadius: 16, padding: '20px',
            fontSize: 20, fontWeight: 800, cursor: feedback ? 'default' : 'pointer',
            color: '#1A1A2E',
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          }}>{c}</button>
        ))}
      </div>

      {/* Big show overlay */}
      {bigShow && (
        <div onClick={() => setBigShow(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100,
        }}>
          <div style={{ fontSize: 180, filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.3))' }}>
            {q.emoji}
          </div>
        </div>
      )}
    </div>
  )
}
