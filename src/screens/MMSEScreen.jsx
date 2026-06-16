import { useState } from 'react'

const QUESTIONS = [
  { id: 1, category: '지남력', q: '오늘은 몇 년도입니까?', type: 'input', answer: '2026', points: 1 },
  { id: 2, category: '지남력', q: '지금 계절은 무엇입니까?', type: 'choice', choices: ['봄', '여름', '가을', '겨울'], answer: '여름', points: 1 },
  { id: 3, category: '지남력', q: '오늘은 무슨 요일입니까?', type: 'choice', choices: ['월요일','화요일','수요일','목요일','금요일','토요일','일요일'], answer: () => ['일','월','화','수','목','금','토'][new Date().getDay()]+'요일', points: 1 },
  { id: 4, category: '지남력', q: '지금 계신 곳은 어디입니까?', type: 'choice', choices: ['집', '병원', '학교', '공원'], answer: '집', points: 1 },
  { id: 5, category: '기억 등록', q: '다음 3개 단어를 기억해 주세요:\n\n🌸 봄꽃  /  ☕ 커피  /  🐦 새\n\n잘 기억하셨나요?', type: 'confirm', points: 3 },
  { id: 6, category: '주의집중', q: '100에서 7을 빼면 얼마인가요?', type: 'number', answer: '93', points: 1 },
  { id: 7, category: '주의집중', q: '93에서 7을 빼면 얼마인가요?', type: 'number', answer: '86', points: 1 },
  { id: 8, category: '주의집중', q: '86에서 7을 빼면 얼마인가요?', type: 'number', answer: '79', points: 1 },
  { id: 9, category: '기억 회상', q: '아까 기억한 첫 번째 단어는 무엇이었나요?', type: 'choice', choices: ['봄꽃', '장미', '튤립', '국화'], answer: '봄꽃', points: 1 },
  { id: 10, category: '기억 회상', q: '아까 기억한 두 번째 단어는 무엇이었나요?', type: 'choice', choices: ['주스', '물', '커피', '차'], answer: '커피', points: 1 },
  { id: 11, category: '기억 회상', q: '아까 기억한 세 번째 단어는 무엇이었나요?', type: 'choice', choices: ['나비', '새', '물고기', '강아지'], answer: '새', points: 1 },
  { id: 12, category: '언어', q: '이것은 무엇인가요? ✏️', type: 'choice', choices: ['연필', '볼펜', '사인펜', '크레파스'], answer: '연필', points: 1 },
  { id: 13, category: '언어', q: '"간장 공장 공장장"을\n따라 말할 수 있으면 "예"를 눌러 주세요', type: 'yn', points: 1 },
  { id: 14, category: '지시 따르기', q: '다음을 따라해 주세요:\n"눈을 감으세요"\n→ 눈을 감았다가 뜨셨으면 "예"를 눌러 주세요', type: 'yn', points: 1 },
  { id: 15, category: '지시 따르기', q: '"오른손을 들어 주세요"\n→ 오른손을 드셨으면 "예"를 눌러 주세요', type: 'yn', points: 1 },
]

export default function MMSEScreen({ navigate, SCREENS }) {
  const [started, setStarted] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [inputVal, setInputVal] = useState('')

  const q = QUESTIONS[step]
  const totalPts = QUESTIONS.reduce((a, q) => a + q.points, 0)

  const getScore = () => {
    let s = 0
    QUESTIONS.forEach(q => {
      const a = answers[q.id]
      if (q.type === 'confirm' || q.type === 'yn') { if (a === true) s += q.points }
      else {
        const correct = typeof q.answer === 'function' ? q.answer() : q.answer
        if (a && a.toLowerCase() === correct.toLowerCase()) s += q.points
      }
    })
    return s
  }

  const answer = (val) => {
    setAnswers(p => ({ ...p, [q.id]: val }))
    setInputVal('')
    if (step < QUESTIONS.length - 1) setStep(s => s + 1)
    else setStep(QUESTIONS.length)
  }

  if (!started) {
    return (
      <div style={{ minHeight: '100vh', background: '#FFF8F2' }}>
        <div style={{
          background: 'linear-gradient(135deg, #FFBCCA, #FFB07A)',
          padding: '52px 24px 28px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', right: -20, top: -20 }} />
          <button onClick={() => navigate(SCREENS.HOME)} style={{
            background: 'rgba(255,255,255,0.4)', color: '#5A2814', border: 'none',
            borderRadius: 12, padding: '8px 16px', fontSize: 15, fontWeight: 700,
            marginBottom: 16, cursor: 'pointer',
          }}>← 홈</button>
          <div style={{ fontSize: 26, fontWeight: 900, color: '#5A2814' }}>마음 상태 확인 🌼</div>
          <div style={{ fontSize: 14, color: 'rgba(90,40,20,0.75)', marginTop: 4 }}>
            간이 인지 기능 검사 (MMSE 스타일)
          </div>
        </div>
        <div style={{ padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: 20, padding: '24px', marginBottom: 16, boxShadow: '0 3px 14px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 18, fontWeight: 900, marginBottom: 12, color: '#3D2B1F' }}>📋 검사 안내</div>
            <div style={{ fontSize: 16, lineHeight: 1.85, color: '#5A3F34' }}>
              • 총 {QUESTIONS.length}문항 / {totalPts}점 만점<br/>
              • 약 5~10분 소요됩니다<br/>
              • 조용하고 편안한 장소에서 해주세요<br/>
              • 천천히 잘 생각하고 답해 주세요 🌸
            </div>
          </div>
          <div style={{ background: '#FFFBF0', borderRadius: 16, padding: '14px 18px', marginBottom: 24, border: '2px solid #FFE4A0' }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#A07820' }}>⚠️ 참고사항</div>
            <div style={{ fontSize: 13, color: '#7A5C20', marginTop: 6, lineHeight: 1.6 }}>
              이 검사는 의료적 진단이 아닌 참고용입니다. 정확한 진단은 전문 의료기관을 방문해 주세요.
            </div>
          </div>
          <button onClick={() => setStarted(true)} style={{
            width: '100%', background: 'linear-gradient(135deg, #E8715A, #FF9A8B)',
            color: 'white', borderRadius: 20, padding: '22px', fontSize: 20,
            fontWeight: 900, border: 'none', cursor: 'pointer',
            boxShadow: '0 6px 20px rgba(232,113,90,0.38)',
          }}>검사 시작하기 🌸</button>
        </div>
      </div>
    )
  }

  if (step >= QUESTIONS.length) {
    const score = getScore()
    const pct = Math.round((score / totalPts) * 100)
    const lvl = score >= 24 ? { label: '정상 범위', color: '#6DBE8A', desc: '인지 기능이 정상 범위에 있어요. 앞으로도 마음봄날과 함께 건강하게 지내봐요!' }
      : score >= 18 ? { label: '경도 주의', color: '#F4B942', desc: '경도 인지저하 가능성이 있어요. 꾸준한 활동이 도움이 됩니다.' }
      : { label: '전문의 상담 권장', color: '#E8715A', desc: '전문의 상담을 권장드려요. 가까운 병원에 방문해 보세요.' }

    return (
      <div style={{ minHeight: '100vh', background: '#FFF8F2', padding: '60px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 60, marginBottom: 16 }}>🌸</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#3D2B1F', marginBottom: 8 }}>검사 완료!</div>
        <div style={{ fontSize: 16, color: '#8B6F60', marginBottom: 28 }}>수고하셨어요</div>
        <div style={{ background: 'white', borderRadius: 24, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.06)', marginBottom: 20 }}>
          <div style={{
            width: 130, height: 130, borderRadius: '50%', margin: '0 auto 20px',
            background: `conic-gradient(${lvl.color} ${pct*3.6}deg, #FFE4D6 ${pct*3.6}deg)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: lvl.color }}>{score}</div>
              <div style={{ fontSize: 12, color: '#8B6F60' }}>/{totalPts}점</div>
            </div>
          </div>
          <div style={{ display: 'inline-block', background: lvl.color + '20', color: lvl.color, fontWeight: 900, fontSize: 18, padding: '7px 20px', borderRadius: 30, marginBottom: 12 }}>{lvl.label}</div>
          <div style={{ fontSize: 15, color: '#5A3F34', lineHeight: 1.7 }}>{lvl.desc}</div>
        </div>
        <button onClick={() => navigate(SCREENS.HOME)} style={{
          width: '100%', background: 'linear-gradient(135deg, #E8715A, #FF9A8B)',
          color: 'white', borderRadius: 18, padding: '20px', fontSize: 20, fontWeight: 800,
          border: 'none', cursor: 'pointer', boxShadow: '0 6px 20px rgba(232,113,90,0.35)',
        }}>🏠 홈으로</button>
      </div>
    )
  }

  return (
    <div className="screen">
      <div className="game-header">
        <button className="back-btn" onClick={() => navigate(SCREENS.HOME)}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: '#8B6F60', marginBottom: 4 }}>
            {q.category} • {step+1}/{QUESTIONS.length}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(step/QUESTIONS.length)*100}%` }} />
          </div>
        </div>
      </div>

      <div style={{
        background: 'white', borderRadius: 22, padding: '28px 24px',
        boxShadow: '0 4px 20px rgba(232,113,90,0.1)', marginBottom: 22,
        minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'center',
      }}>
        <div style={{ fontSize: 13, color: '#E8715A', fontWeight: 700, marginBottom: 10 }}>Q{step+1}. {q.category}</div>
        <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.65, color: '#3D2B1F', whiteSpace: 'pre-line' }}>{q.q}</div>
      </div>

      {q.type === 'choice' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {q.choices.map(c => (
            <button key={c} onClick={() => answer(c)} style={{
              background: 'white', borderRadius: 16, padding: '18px 20px',
              fontSize: 20, fontWeight: 700, color: '#3D2B1F',
              border: '3px solid #FFD4C2', cursor: 'pointer', textAlign: 'left',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>{c}</button>
          ))}
        </div>
      )}

      {(q.type === 'input' || q.type === 'number') && (
        <div>
          <input value={inputVal} onChange={e => setInputVal(e.target.value)} type={q.type === 'number' ? 'number' : 'text'}
            placeholder="답을 입력하세요..." style={{
              width: '100%', padding: '20px', borderRadius: 16, fontSize: 22,
              border: '3px solid #FFD4C2', marginBottom: 14, outline: 'none', fontFamily: 'inherit', fontWeight: 700,
            }} onKeyDown={e => e.key === 'Enter' && inputVal && answer(inputVal)} />
          <button onClick={() => inputVal && answer(inputVal)} style={{
            width: '100%', background: 'linear-gradient(135deg, #E8715A, #FF9A8B)',
            color: 'white', borderRadius: 16, padding: '20px', fontSize: 20, fontWeight: 800, border: 'none', cursor: 'pointer',
          }}>확인 →</button>
        </div>
      )}

      {(q.type === 'confirm' || q.type === 'yn') && (
        <div style={{ display: 'flex', gap: 14 }}>
          <button onClick={() => answer(true)} style={{
            flex: 1, background: 'linear-gradient(135deg, #6DBE8A, #4CAF72)', color: 'white',
            borderRadius: 16, padding: '22px', fontSize: 22, fontWeight: 900, border: 'none', cursor: 'pointer',
          }}>✅ 예</button>
          <button onClick={() => answer(false)} style={{
            flex: 1, background: 'linear-gradient(135deg, #E8715A, #FF9A8B)', color: 'white',
            borderRadius: 16, padding: '22px', fontSize: 22, fontWeight: 900, border: 'none', cursor: 'pointer',
          }}>아니오</button>
        </div>
      )}
    </div>
  )
}
