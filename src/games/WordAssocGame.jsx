import { useState, useEffect } from 'react'

const QUESTIONS = [
  { word: '🍎 사과', hint: '과일', choices: ['배 🍐', '당근 🥕', '오이 🥒', '고추 🌶️'], answer: '배 🍐' },
  { word: '🐕 강아지', hint: '동물', choices: ['고양이 🐈', '자동차 🚗', '책 📚', '연필 ✏️'], answer: '고양이 🐈' },
  { word: '🌸 봄', hint: '계절', choices: ['여름 ☀️', '겨울 ❄️', '가을 🍂', '봄 🌸'], answer: '여름 ☀️' },
  { word: '🏊 수영', hint: '운동', choices: ['자전거 🚲', '야구 ⚾', '축구 ⚽', '태권도 🥋'], answer: '자전거 🚲' },
  { word: '☕ 커피', hint: '음료', choices: ['차 🍵', '사과 🍎', '빵 🍞', '국수 🍜'], answer: '차 🍵' },
  { word: '📚 책', hint: '공부', choices: ['연필 ✏️', '자동차 🚗', '침대 🛏️', '꽃 🌷'], answer: '연필 ✏️' },
  { word: '🌙 달', hint: '하늘', choices: ['별 ⭐', '물고기 🐟', '꽃 🌸', '나무 🌳'], answer: '별 ⭐' },
  { word: '🍚 밥', hint: '식사', choices: ['국 🍲', '자전거 🚲', '우산 ☂️', '신발 👟'], answer: '국 🍲' },
  { word: '🔴 빨강', hint: '색깔', choices: ['파랑 🔵', '원 ⭕', '삼각형 🔺', '별 ⭐'], answer: '파랑 🔵' },
  { word: '🎵 음악', hint: '예술', choices: ['그림 🎨', '돌 🪨', '물 💧', '불 🔥'], answer: '그림 🎨' },
]

export default function WordAssocGame({ navigate, SCREENS }) {
  const [started, setStarted] = useState(false)
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [timeLeft, setTimeLeft] = useState(15)
  const [shuffled] = useState(() => [...QUESTIONS].sort(() => Math.random() - 0.5))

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
    const correct = ans === q.answer
    setFeedback(correct ? 'correct' : 'wrong')
    if (correct) setScore(s => s + 1)

    setTimeout(() => {
      const next = idx + 1
      if (next >= shuffled.length) {
        navigate(SCREENS.RESULT, {
          gameName: '단어 연상',
          score: correct ? score + 1 : score,
          maxScore: shuffled.length,
          gameScreen: SCREENS.GAME_WORD,
        })
      } else {
        setIdx(next)
        setFeedback(null)
        setTimeLeft(15)
      }
    }, 1200)
  }

  if (!started) {
    return (
      <div className="screen">
        <div className="game-header">
          <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
          <div className="title-medium">단어 연상 📝</div>
        </div>
        <div style={{ background: 'white', borderRadius: 24, padding: 28, marginBottom: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 64, textAlign: 'center', marginBottom: 16 }}>📝</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>게임 방법</div>
          <div style={{ fontSize: 16, lineHeight: 1.8, color: '#374151' }}>
            • 단어를 보고 연관된 것을 고르세요<br/>
            • 15초 안에 답을 선택해야 해요<br/>
            • 총 {QUESTIONS.length}문제입니다
          </div>
          <div style={{ marginTop: 16, padding: '14px', background: '#F0F4FF', borderRadius: 14 }}>
            <div style={{ fontSize: 15, color: '#5B5BD6', fontWeight: 700 }}>예시)</div>
            <div style={{ fontSize: 15, color: '#374151' }}>🍎 사과 → 과일 → 🍐 배</div>
          </div>
        </div>
        <button onClick={() => setStarted(true)} style={{
          width: '100%', background: 'linear-gradient(135deg, #f7971e, #ffd200)',
          color: 'white', borderRadius: 18, padding: '22px', fontSize: 22,
          fontWeight: 900, border: 'none', cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(247,151,30,0.4)',
        }}>게임 시작! 📝</button>
      </div>
    )
  }

  const timerColor = timeLeft <= 5 ? '#E74C3C' : timeLeft <= 10 ? '#F39C12' : '#28A745'

  return (
    <div className="screen">
      <div className="game-header">
        <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>단어 연상 📝</div>
        </div>
        <div className="score-badge">{score}/{shuffled.length}</div>
      </div>

      <div className="progress-bar" style={{ marginBottom: 16 }}>
        <div className="progress-fill" style={{ width: `${(idx / shuffled.length) * 100}%` }} />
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

      {/* Word card */}
      <div style={{
        background: 'linear-gradient(135deg, #f7971e, #ffd200)',
        borderRadius: 24, padding: '32px 24px', marginBottom: 12,
        textAlign: 'center', boxShadow: '0 4px 20px rgba(247,151,30,0.3)',
      }}>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.9)', marginBottom: 8 }}>
          힌트: {q.hint}
        </div>
        <div style={{ fontSize: 42, fontWeight: 900, color: 'white' }}>{q.word}</div>
        <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', marginTop: 8 }}>
          와 연관된 것은?
        </div>
      </div>

      {feedback && (
        <div style={{
          textAlign: 'center', fontSize: 20, fontWeight: 900, marginBottom: 12,
          color: feedback === 'correct' ? '#28A745' : '#E74C3C',
        }}>
          {feedback === 'correct' ? '✅ 정답!' : `❌ 오답! 정답: ${q.answer}`}
        </div>
      )}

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
            borderRadius: 16, padding: '20px 12px',
            fontSize: 18, fontWeight: 800, cursor: feedback ? 'default' : 'pointer',
            color: '#1A1A2E', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          }}>{c}</button>
        ))}
      </div>
    </div>
  )
}
