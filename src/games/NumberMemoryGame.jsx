import { useState, useEffect } from 'react'

function generateNumber(length) {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join('')
}

export default function NumberMemoryGame({ navigate, SCREENS }) {
  const [phase, setPhase] = useState('intro') // intro, show, input, result
  const [round, setRound] = useState(1)
  const [length, setLength] = useState(3)
  const [target, setTarget] = useState('')
  const [inputVal, setInputVal] = useState('')
  const [score, setScore] = useState(0)
  const [maxRounds] = useState(5)
  const [countdown, setCountdown] = useState(3)
  const [showTime, setShowTime] = useState(3)
  const [wrong, setWrong] = useState(false)

  const startRound = (num) => {
    const t = generateNumber(num || length)
    setTarget(t)
    setInputVal('')
    setWrong(false)
    setPhase('show')
    setCountdown(Math.max(2, t.length))
  }

  useEffect(() => {
    if (phase !== 'show') return
    setShowTime(Math.max(2, target.length))
    const timer = setInterval(() => {
      setShowTime(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          setPhase('input')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [phase, target])

  const check = () => {
    if (inputVal === target) {
      setScore(s => s + 1)
      setWrong(false)
      if (round >= maxRounds) {
        setPhase('done')
      } else {
        setRound(r => r + 1)
        const newLen = Math.min(length + 1, 9)
        setLength(newLen)
        setTimeout(() => startRound(newLen), 600)
        setPhase('next')
      }
    } else {
      setWrong(true)
      setInputVal('')
    }
  }

  const numInput = (d) => {
    if (d === '⌫') {
      setInputVal(p => p.slice(0,-1))
    } else if (inputVal.length < target.length) {
      setInputVal(p => p + d)
    }
  }

  if (phase === 'intro') {
    return (
      <div className="screen">
        <div className="game-header">
          <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
          <div className="title-medium">숫자 기억 🔢</div>
        </div>
        <div style={{ background: 'white', borderRadius: 24, padding: 28, marginBottom: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 64, textAlign: 'center', marginBottom: 16 }}>🔢</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>게임 방법</div>
          <div style={{ fontSize: 16, lineHeight: 1.8, color: '#374151' }}>
            • 화면에 숫자가 잠깐 보입니다<br/>
            • 숫자가 사라지면 기억해서 입력하세요<br/>
            • 총 {maxRounds}라운드 진행됩니다<br/>
            • 라운드마다 숫자가 길어집니다<br/>
          </div>
        </div>
        <button onClick={() => startRound(3)} style={{
          width: '100%', background: 'linear-gradient(135deg, #f093fb, #f5576c)',
          color: 'white', borderRadius: 18, padding: '22px', fontSize: 22,
          fontWeight: 900, border: 'none', cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(245,87,108,0.4)',
        }}>게임 시작! 🚀</button>
      </div>
    )
  }

  if (phase === 'done') {
    navigate(SCREENS.RESULT, {
      gameName: '숫자 기억',
      score,
      maxScore: maxRounds,
      gameScreen: SCREENS.GAME_NUMBER,
    })
    return null
  }

  return (
    <div className="screen">
      <div className="game-header">
        <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>숫자 기억 🔢</div>
        </div>
        <div className="score-badge">
          {round}/{maxRounds} 라운드
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((round-1) / maxRounds) * 100}%` }} />
        </div>
      </div>

      {/* Score */}
      <div style={{ textAlign: 'center', marginBottom: 24, fontSize: 16, color: '#6B7280' }}>
        현재 점수: <strong style={{ color: '#5B5BD6', fontSize: 20 }}>{score}점</strong>
      </div>

      {phase === 'show' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 16, color: '#6B7280', marginBottom: 12 }}>
            잘 기억하세요! ({showTime}초)
          </div>
          <div style={{
            background: 'linear-gradient(135deg, #f093fb, #f5576c)',
            borderRadius: 24, padding: '40px 20px', marginBottom: 20,
          }}>
            <div style={{
              fontSize: 52, fontWeight: 900, color: 'white',
              letterSpacing: 12, textShadow: '0 2px 10px rgba(0,0,0,0.2)',
            }}>
              {target}
            </div>
          </div>
          <div style={{ fontSize: 24, color: '#FF6B35', fontWeight: 800 }}>
            {showTime}초
          </div>
        </div>
      )}

      {(phase === 'input' || phase === 'next') && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, color: '#1A1A2E' }}>
            숫자를 입력하세요 ({target.length}자리)
          </div>

          {/* Display input */}
          <div style={{
            background: wrong ? '#FFE8E8' : '#F0F4FF',
            borderRadius: 20, padding: '24px', marginBottom: 20,
            border: `3px solid ${wrong ? '#DC3545' : '#E0E7FF'}`,
            transition: 'all 0.2s',
          }}>
            <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: 10, color: wrong ? '#DC3545' : '#1A1A2E', minHeight: 60 }}>
              {inputVal || <span style={{ opacity: 0.2 }}>{'?'.repeat(target.length)}</span>}
            </div>
          </div>

          {wrong && (
            <div style={{ color: '#DC3545', fontWeight: 700, marginBottom: 12, fontSize: 16 }}>
              ❌ 틀렸어요! 정답: {target}
            </div>
          )}

          {/* Number pad */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, maxWidth: 300, margin: '0 auto' }}>
            {['1','2','3','4','5','6','7','8','9','','0','⌫'].map((d, i) => (
              <button key={i} disabled={!d} onClick={() => numInput(d)} style={{
                height: 68, background: d ? 'white' : 'transparent',
                border: d ? '2px solid #E0E7FF' : 'none',
                borderRadius: 14, fontSize: 24, fontWeight: 700,
                cursor: d ? 'pointer' : 'default',
                boxShadow: d ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              }}>{d}</button>
            ))}
          </div>

          <button
            onClick={check}
            disabled={inputVal.length < target.length}
            style={{
              width: '100%', marginTop: 16,
              background: inputVal.length >= target.length ? 'linear-gradient(135deg, #f093fb, #f5576c)' : '#E0E7FF',
              color: 'white', borderRadius: 16, padding: '18px',
              fontSize: 20, fontWeight: 800, border: 'none', cursor: 'pointer',
              maxWidth: 300,
            }}
          >
            {wrong ? '🔄 다시 시도' : '✅ 확인'}
          </button>

          {wrong && (
            <button onClick={() => {
              if (round >= maxRounds) { setPhase('done') }
              else {
                setRound(r => r + 1)
                const newLen = Math.max(3, length - 1)
                setLength(newLen)
                startRound(newLen)
              }
            }} style={{
              width: '100%', marginTop: 10,
              background: 'transparent', color: '#6B7280',
              border: 'none', fontSize: 16, cursor: 'pointer', maxWidth: 300,
            }}>다음으로 넘어가기 →</button>
          )}
        </div>
      )}
    </div>
  )
}
