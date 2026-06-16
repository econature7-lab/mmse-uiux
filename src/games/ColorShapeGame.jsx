import { useState, useEffect } from 'react'

const COLORS = [
  { name: '빨강', hex: '#E74C3C' },
  { name: '파랑', hex: '#3498DB' },
  { name: '초록', hex: '#27AE60' },
  { name: '노랑', hex: '#F1C40F' },
  { name: '보라', hex: '#9B59B6' },
  { name: '주황', hex: '#E67E22' },
]

const SHAPES = [
  { name: '원', svg: (color) => `<circle cx="50" cy="50" r="45" fill="${color}"/>` },
  { name: '세모', svg: (color) => `<polygon points="50,5 95,95 5,95" fill="${color}"/>` },
  { name: '네모', svg: (color) => `<rect x="5" y="5" width="90" height="90" fill="${color}"/>` },
  { name: '별', svg: (color) => `<polygon points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35" fill="${color}"/>` },
]

function ShapeSVG({ shape, color, size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100"
      dangerouslySetInnerHTML={{ __html: shape.svg(color) }}
    />
  )
}

function makeQuestion() {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)]
  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)]
  const type = Math.random() > 0.5 ? 'color' : 'shape'

  let choices, answer
  if (type === 'color') {
    answer = color.name
    const others = COLORS.filter(c => c.name !== color.name).sort(() => Math.random() - 0.5).slice(0, 3)
    choices = [...others.map(c => c.name), color.name].sort(() => Math.random() - 0.5)
  } else {
    answer = shape.name
    const others = SHAPES.filter(s => s.name !== shape.name).sort(() => Math.random() - 0.5).slice(0, 3)
    choices = [...others.map(s => s.name), shape.name].sort(() => Math.random() - 0.5)
  }

  return { color, shape, type, choices, answer }
}

export default function ColorShapeGame({ navigate, SCREENS }) {
  const [started, setStarted] = useState(false)
  const [q, setQ] = useState(null)
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [maxRounds] = useState(8)
  const [feedback, setFeedback] = useState(null) // 'correct' | 'wrong'
  const [timeLeft, setTimeLeft] = useState(10)

  const nextQuestion = () => {
    setQ(makeQuestion())
    setFeedback(null)
    setTimeLeft(10)
  }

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
  }, [started, q, feedback])

  const handleAnswer = (ans) => {
    const correct = ans === q.answer
    setFeedback(correct ? 'correct' : 'wrong')
    if (correct) setScore(s => s + 1)

    setTimeout(() => {
      const newRound = round + 1
      if (newRound >= maxRounds) {
        navigate(SCREENS.RESULT, {
          gameName: '색깔/모양 맞추기',
          score: correct ? score + 1 : score,
          maxScore: maxRounds,
          gameScreen: SCREENS.GAME_COLOR,
        })
      } else {
        setRound(newRound)
        nextQuestion()
      }
    }, 1000)
  }

  if (!started) {
    return (
      <div className="screen">
        <div className="game-header">
          <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
          <div className="title-medium">색깔/모양 맞추기 🎨</div>
        </div>
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 28 }}>
            {SHAPES.map(s => (
              <div key={s.name} style={{
                background: 'white', borderRadius: 16, padding: 16,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              }}>
                <ShapeSVG shape={s} color={COLORS[Math.floor(Math.random()*COLORS.length)].hex} size={60} />
                <span style={{ fontSize: 14, fontWeight: 700 }}>{s.name}</span>
              </div>
            ))}
          </div>
          <div style={{ background: 'white', borderRadius: 20, padding: 24, marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>게임 방법</div>
            <div style={{ fontSize: 16, lineHeight: 1.8, color: '#374151', textAlign: 'left' }}>
              • 도형의 색깔 또는 모양을 맞추세요<br/>
              • 10초 안에 답을 선택해야 해요<br/>
              • 총 {maxRounds}문제입니다
            </div>
          </div>
          <button onClick={() => { setStarted(true); nextQuestion(); setRound(0) }} style={{
            width: '100%', background: 'linear-gradient(135deg, #11998e, #38ef7d)',
            color: 'white', borderRadius: 18, padding: '22px', fontSize: 22,
            fontWeight: 900, border: 'none', cursor: 'pointer',
            boxShadow: '0 6px 20px rgba(40,167,69,0.4)',
          }}>게임 시작! 🎨</button>
        </div>
      </div>
    )
  }

  if (!q) return null

  const timerColor = timeLeft <= 3 ? '#E74C3C' : timeLeft <= 6 ? '#F39C12' : '#28A745'

  return (
    <div className="screen">
      <div className="game-header">
        <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>색깔/모양 맞추기 🎨</div>
        </div>
        <div className="score-badge">{score}/{maxRounds}</div>
      </div>

      <div className="progress-bar" style={{ marginBottom: 20 }}>
        <div className="progress-fill" style={{ width: `${(round / maxRounds) * 100}%` }} />
      </div>

      {/* Timer */}
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: timerColor + '20', borderRadius: 20, padding: '6px 16px',
        }}>
          <span style={{ fontSize: 18 }}>⏱️</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: timerColor }}>{timeLeft}초</span>
        </div>
      </div>

      {/* Shape display */}
      <div style={{
        background: 'white', borderRadius: 24, padding: '32px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: 24,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        border: feedback === 'correct' ? '3px solid #28A745'
          : feedback === 'wrong' ? '3px solid #E74C3C' : '3px solid transparent',
      }}>
        <ShapeSVG shape={q.shape} color={q.color.hex} size={110} />
        {feedback && (
          <div style={{
            marginTop: 12, fontSize: 22, fontWeight: 900,
            color: feedback === 'correct' ? '#28A745' : '#E74C3C',
          }}>
            {feedback === 'correct' ? '✅ 정답!' : `❌ 오답! 정답: ${q.answer}`}
          </div>
        )}
      </div>

      {/* Question */}
      <div style={{ fontSize: 22, fontWeight: 800, textAlign: 'center', marginBottom: 20, color: '#1A1A2E' }}>
        {q.type === 'color' ? '이 도형의 색깔은?' : '이 도형의 모양은?'}
      </div>

      {/* Choices */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {q.choices.map(c => (
          <button key={c} onClick={() => !feedback && handleAnswer(c)} style={{
            background: feedback
              ? c === q.answer ? '#28A74520' : '#F8F9FA'
              : 'white',
            border: feedback
              ? c === q.answer ? '3px solid #28A745' : '3px solid #E0E7FF'
              : '3px solid #E0E7FF',
            borderRadius: 16, padding: '18px',
            fontSize: 20, fontWeight: 800, cursor: feedback ? 'default' : 'pointer',
            color: '#1A1A2E',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            {q.type === 'color' && (
              <div style={{
                width: 24, height: 24, borderRadius: '50%',
                background: COLORS.find(col => col.name === c)?.hex || '#ccc',
              }} />
            )}
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
