export default function GameSelectScreen({ navigate, SCREENS }) {
  const games = [
    {
      id: SCREENS.GAME_MEMORY,
      icon: '🌸',
      name: '꽃잎 카드 기억',
      desc: '같은 카드를 찾아보세요',
      gradient: 'linear-gradient(135deg, #FFB7C5, #FF8FA3)',
      badgeColor: '#C0446A',
      badgeBg: '#FFE8EF',
      difficulty: '중급',
    },
    {
      id: SCREENS.GAME_NUMBER,
      icon: '🔢',
      name: '숫자 기억하기',
      desc: '숫자를 기억하고 맞춰보세요',
      gradient: 'linear-gradient(135deg, #FFAB76, #FF8C42)',
      badgeColor: '#B05A10',
      badgeBg: '#FFEEDD',
      difficulty: '중급',
    },
    {
      id: SCREENS.GAME_COLOR,
      icon: '🎨',
      name: '색깔 & 모양',
      desc: '색깔과 모양을 맞춰보세요',
      gradient: 'linear-gradient(135deg, #6DBE8A, #4CAF72)',
      badgeColor: '#1A7040',
      badgeBg: '#E6F7EE',
      difficulty: '초급',
    },
    {
      id: SCREENS.GAME_WORD,
      icon: '📖',
      name: '단어 연상',
      desc: '연관된 단어를 찾아보세요',
      gradient: 'linear-gradient(135deg, #C4B5E8, #A088D4)',
      badgeColor: '#5C3A8A',
      badgeBg: '#F0ECFF',
      difficulty: '초급',
    },
    {
      id: SCREENS.GAME_MATH,
      icon: '🌻',
      name: '즐거운 계산',
      desc: '덧셈 뺄셈을 풀어보세요',
      gradient: 'linear-gradient(135deg, #FFCC70, #FFB030)',
      badgeColor: '#8A5A00',
      badgeBg: '#FFF5D6',
      difficulty: '중급',
    },
    {
      id: SCREENS.GAME_PICTURE,
      icon: '🖼️',
      name: '그림 이름 맞추기',
      desc: '그림을 보고 이름을 맞추세요',
      gradient: 'linear-gradient(135deg, #87CEEB, #5BA8D8)',
      badgeColor: '#1A5C8A',
      badgeBg: '#E6F4FF',
      difficulty: '초급',
    },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F2' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #FFBCCA, #FFB07A)',
        padding: '52px 24px 28px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: 120, height: 120, borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)', right: -20, top: -20,
        }} />
        <button onClick={() => navigate('home')} style={{
          background: 'rgba(255,255,255,0.4)',
          color: '#5A2814',
          border: 'none',
          borderRadius: 12,
          padding: '8px 16px',
          fontSize: 15,
          fontWeight: 700,
          marginBottom: 16,
          cursor: 'pointer',
          position: 'relative', zIndex: 1,
        }}>← 홈</button>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#5A2814', position: 'relative', zIndex: 1 }}>
          활동 선택 🎮
        </div>
        <div style={{ fontSize: 14, color: 'rgba(90,40,20,0.75)', marginTop: 5, position: 'relative', zIndex: 1 }}>
          6가지 두뇌 활동 중 마음에 드는 것을 골라보세요
        </div>
      </div>

      {/* Game list */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {games.map(game => (
          <button
            key={game.id}
            onClick={() => navigate(game.id)}
            style={{
              background: 'white',
              borderRadius: 20,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 3px 14px rgba(0,0,0,0.07)',
              overflow: 'hidden',
              display: 'flex',
              textAlign: 'left',
              width: '100%',
            }}
          >
            {/* Icon panel */}
            <div style={{
              background: game.gradient,
              width: 78,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              flexShrink: 0,
              minHeight: 76,
            }}>
              {game.icon}
            </div>
            {/* Info */}
            <div style={{ padding: '14px 16px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                <span style={{ fontSize: 18, fontWeight: 900, color: '#3D2B1F' }}>{game.name}</span>
                <span style={{
                  background: game.badgeBg,
                  color: game.badgeColor,
                  fontSize: 11, fontWeight: 800,
                  padding: '2px 9px', borderRadius: 20,
                }}>{game.difficulty}</span>
              </div>
              <div style={{ fontSize: 13, color: '#8B6F60' }}>{game.desc}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 20, color: '#D4B8AC' }}>›</div>
          </button>
        ))}
      </div>

      <div style={{ height: 40 }} />
    </div>
  )
}
