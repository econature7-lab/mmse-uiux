import { useState, useEffect, useCallback } from 'react'

const EMOJIS = ['🌸','🌺','🌻','🌼','🌷','🍀','🦋','🐝','🌈','🍓','🌙','⭐']

function makeCards(count) {
  const selected = EMOJIS.slice(0, count)
  const doubled = [...selected, ...selected]
  return doubled
    .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
    .sort(() => Math.random() - 0.5)
}

export default function MemoryCardGame({ navigate, SCREENS }) {
  const [level, setLevel] = useState(null) // null = select level
  const [cards, setCards] = useState([])
  const [selected, setSelected] = useState([])
  const [moves, setMoves] = useState(0)
  const [matched, setMatched] = useState(0)
  const [startTime] = useState(Date.now())
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)

  const levels = [
    { label: '쉬움', pairs: 4, desc: '4쌍 (초급)', color: '#28A745' },
    { label: '보통', pairs: 6, desc: '6쌍 (중급)', color: '#F39C12' },
    { label: '어려움', pairs: 8, desc: '8쌍 (고급)', color: '#E74C3C' },
  ]

  const startGame = (pairs) => {
    setCards(makeCards(pairs))
    setLevel(pairs)
    setSelected([])
    setMoves(0)
    setMatched(0)
    setFinished(false)
  }

  const flip = useCallback((cardId) => {
    if (selected.length === 2) return
    setCards(prev => {
      const card = prev.find(c => c.id === cardId)
      if (!card || card.flipped || card.matched) return prev
      return prev.map(c => c.id === cardId ? { ...c, flipped: true } : c)
    })
    setSelected(prev => [...prev, cardId])
  }, [selected])

  useEffect(() => {
    if (selected.length !== 2) return
    const [id1, id2] = selected
    const c1 = cards.find(c => c.id === id1)
    const c2 = cards.find(c => c.id === id2)
    setMoves(m => m + 1)

    if (c1.emoji === c2.emoji) {
      setCards(prev => prev.map(c =>
        c.id === id1 || c.id === id2 ? { ...c, matched: true } : c
      ))
      setMatched(m => {
        const newM = m + 1
        if (newM === (level || 0)) {
          const elapsed = Math.round((Date.now() - startTime) / 1000)
          const s = Math.max(10, 100 - moves * 2 - Math.floor(elapsed / 10))
          setScore(s)
          setTimeout(() => setFinished(true), 500)
        }
        return newM
      })
      setSelected([])
    } else {
      setTimeout(() => {
        setCards(prev => prev.map(c =>
          c.id === id1 || c.id === id2 ? { ...c, flipped: false } : c
        ))
        setSelected([])
      }, 900)
    }
  }, [selected])

  if (!level) {
    return (
      <div className="screen">
        <div className="game-header">
          <button className="back-btn" onClick={() => navigate(SCREENS.GAMES)}>←</button>
          <div>
            <div className="title-medium">기억력 카드 🃏</div>
            <div style={{ color: '#6B7280', fontSize: 15 }}>난이도를 선택하세요</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 20 }}>
          {levels.map(lv => (
            <button key={lv.label} onClick={() => startGame(lv.pairs)} style={{
              background: 'white', borderRadius: 20, padding: '24px',
              border: `3px solid ${lv.color}22`,
              cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 16,
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16,
                background: lv.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28,
              }}>
                {lv.label === '쉬움' ? '😊' : lv.label === '보통' ? '😤' : '🔥'}
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 900, color: lv.color }}>{lv.label}</div>
                <div style={{ fontSize: 15, color: '#6B7280' }}>{lv.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (finished) {
    const elapsed = Math.round((Date.now() - startTime) / 1000)
    navigate(SCREENS.RESULT, {
      gameName: '기억력 카드',
      score,
      maxScore: 100,
      time: elapsed,
      gameScreen: SCREENS.GAME_MEMORY,
    })
    return null
  }

  const cols = level <= 4 ? 2 : level <= 6 ? 3 : 4
  const cardSize = level <= 4 ? 100 : level <= 6 ? 80 : 70

  return (
    <div className="screen">
      <div className="game-header">
        <button className="back-btn" onClick={() => setLevel(null)}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>기억력 카드 🃏</div>
          <div style={{ fontSize: 13, color: '#6B7280' }}>맞춘 쌍: {matched}/{level}</div>
        </div>
        <div style={{
          background: '#FFF9E6', borderRadius: 12, padding: '8px 14px',
          fontSize: 15, fontWeight: 800, color: '#B7770D',
        }}>
          {moves}번
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(matched / level) * 100}%` }} />
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 10,
        justifyItems: 'center',
      }}>
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => flip(card.id)}
            style={{
              width: cardSize,
              height: cardSize,
              borderRadius: 16,
              fontSize: cardSize * 0.4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              cursor: card.matched ? 'default' : 'pointer',
              background: card.matched
                ? 'linear-gradient(135deg, #6DBE8A, #4CAF72)'
                : card.flipped
                ? 'linear-gradient(135deg, #E8715A, #FF9A8B)'
                : 'white',
              boxShadow: card.matched
                ? '0 4px 12px rgba(109,190,138,0.35)'
                : '0 4px 16px rgba(0,0,0,0.08)',
              transition: 'all 0.3s',
              transform: card.flipped || card.matched ? 'scale(1)' : 'scale(1)',
            }}
          >
            {(card.flipped || card.matched) ? card.emoji : '?'}
          </button>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: 28, fontSize: 15, color: '#6B7280' }}>
        남은 쌍: {level - matched}개
      </div>
    </div>
  )
}
