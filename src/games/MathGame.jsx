import { useState, useEffect } from 'react'

function generateQ(level) {
  const ops = level <= 1 ? ['+'] : level <= 2 ? ['+', '-'] : ['+', '-', '×']
  const op = ops[Math.floor(Math.random() * ops.length)]
  let a, b, answer

  if (op === '+') {
    a = Math.floor(Math.random() * (level <= 1 ? 10 : 20)) + 1
    b = Math.floor(Math.random() * (level <= 1 ? 10 : 20)) + 1
    answer = a + b
  } else if (op === '-') {
    a = Math.floor(Math.random() * 20) + 10
    b = Math.floor(Math.random() * 10) + 1
    answer = a - b
  } else {
    a = Math.floor(Math.random() * 5) + 2
    b = Math.floor(Math.random() * 5) + 2
    answer = a * b
  }

  // Wrong choices
  const wrongs = new Set()
  while (wrongs.size < 3) {
    const w = answer + (Math.floor(Math.random() * 7) - 3)
    if (w !== answer && w > 0) wrongs.add(w)
  }
  const choices = [...wrongs, answer].sort(() => Math.random() - 0.5)

  return { expr: `${a} ${op} ${b} = ?`, answer, choices }
}

export default function MathGame({ navigate, SCREENS }) {
  const [level, setLevel] = useState(null)
  const [q, setQ] = useState(null)
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [maxRounds] = useState(10)
  const [feedback, setFeedback] = useState(null)
  const [timeLeft, setTimeLeft] = useState(15)

  const startLevel = (lv) => {
    setLevel(lv)
    setRound(0)
    setScore(0)
    setQ(generateQ(lv))
    setFeedback(null)
    setTimeLeft(15)
  }

  useEffect(() => {
    if (level === null || feedback !== null) return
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
  }, [level, q, feedback])

  const handleAnswer = (ans) => {
    const correct = ans === q.answer
    setFeedback({ correct, answer: q.answer })
    if (correct) setScore(s => s + 1)

    setTimeout(() => {
      const next = round + 1
      if (next >= maxRounds) {
        navigate(SCREENS.RESULT, {
          gameName: '간단한 계산',
          score: correct ? score + 1 : score,
          maxScore: maxRounds,
          gameScreen: SCREENS.GAME_MATH,
        })
      } else {
        setRound(next)
        setQ(generateQ(level))
        setFeedback(null)
        setTimeLeft(15)
      }
    }, 1100)
  }

  if (level === null) {
    return (
      <div className="screen">
        <div className="game-header">
          <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
          <div className="title-medium">간단한 계산 ➕</div>
        </div>
        <div style={{ fontSize: 15, color: '#6B7280', marginBottom: 20 }}>난이도를 선택하세요</div>
        {[
          { lv: 1, label: '쉬움', desc: '한 자리 덧셈', emoji: '😊', color: '#28A745' },
          { lv: 2, label: '보통', desc: '두 자리 덧셈/뺄셈', emoji: '😤', color: '#F39C12' },
          { lv: 3, label: '어려움', desc: '덧셈/뺄셈/곱셈', emoji: '🔥', color: '#E74C3C' },
        ].map(d => (
          <button key={d.lv} onClick={() => startLevel(d.lv)} style={{
            width: '100%', background: 'white', borderRadius: 20, padding: '20px 24px',
            border: `3px solid ${d.color}22`,
            cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 16,
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: 14,
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: d.color + '22', fontSize: 28,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{d.emoji}</div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 900, color: d.color }}>{d.label}</div>
              <div style={{ fontSize: 15, color: '#6B7280' }}>{d.desc}</div>
            </div>
          </button>
        ))}
      </div>
    )
  }

  if (!q) return null

  const timerColor = timeLeft <= 5 ? '#E74C3C' : timeLeft <= 8 ? '#F39C12' : '#28A745'

  return (
    <div className="screen">
      <div className="game-header">
        <button className="back-btn" onClick={() => setLevel(null)}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>간단한 계산 ➕</div>
          <div style={{ fontSize: 13, color: '#6B7280' }}>{round + 1}/{maxRounds}문제</div>
        </div>
        <div className="score-badge">{score}점</div>
      </div>

      <div className="progress-bar" style={{ marginBottom: 16 }}>
        <div className="progress-fill" style={{ width: `${(round / maxRounds) * 100}%` }} />
      </div>

      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: timerColor + '20', borderRadius: 20, padding: '6px 16px',
        }}>
          <span style={{ fontSize: 18 }}>⏱️</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: timerColor }}>{timeLeft}초</span>
        </div>
      </div>

      {/* Math problem */}
      <div style={{
        background: 'linear-gradient(135deg, #a18cd1, #fbc2eb)',
        borderRadius: 24, padding: '40px 24px', marginBottom: 20,
        textAlign: 'center', boxShadow: '0 4px 20px rgba(161,140,209,0.3)',
        border: feedback
          ? `3px solid ${feedback.correct ? '#28A745' : '#E74C3C'}`
          : '3px solid transparent',
      }}>
        <div style={{ fontSize: 48, fontWeight: 900, color: 'white', letterSpacing: 4 }}>
          {q.expr}
        </div>
        {feedback && (
          <div style={{ marginTop: 12, fontSize: 22, fontWeight: 900, color: 'white' }}>
            {feedback.correct ? '✅ 정답!' : `❌ 정답: ${feedback.answer}`}
          </div>
        )}
      </div>

      {/* Choices */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {q.choices.map(c => (
          <button key={c} onClick={() => !feedback && handleAnswer(c)} style={{
            background: feedback
              ? c === q.answer ? '#28A74520' : '#F8F9FA'
              : 'white',
            border: feedback
              ? c === q.answer ? '3px solid #28A745' : '3px solid #E0E7FF'
              : '3px solid #E0E7FF',
            borderRadius: 18, padding: '22px',
            fontSize: 28, fontWeight: 900, cursor: feedback ? 'default' : 'pointer',
            color: '#1A1A2E',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          }}>{c}</button>
        ))}
      </div>
    </div>
  )
}
