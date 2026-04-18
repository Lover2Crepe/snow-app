const moodAnimations = {
  happy: 'bounce',
  playful: 'wiggle',
  sleepy: 'float',
  needy: 'pulse',
  grumpy: 'shake',
  sad: 'droop',
}

const moodExpressions = {
  happy: { eyes: '◕‿◕', color: '#f9c6d0' },
  playful: { eyes: '◉‿◉', color: '#c6e8f9' },
  sleepy: { eyes: '－ω－', color: '#d4c6f9' },
  needy: { eyes: '◕︵◕', color: '#f9e4c6' },
  grumpy: { eyes: '>︵<', color: '#f9c6c6' },
  sad: { eyes: '◕︵◕', color: '#c6d4f9' },
}

export default function SnowCat({ mood = 'happy' }) {
  const expr = moodExpressions[mood] || moodExpressions.happy
  const anim = moodAnimations[mood] || 'bounce'

  return (
    <>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-8deg); }
          75% { transform: rotate(8deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.07); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
        @keyframes droop {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(4px) rotate(-3deg); }
        }
      `}</style>

      <div style={{
        animation: `${anim} ${mood === 'sleepy' ? '3s' : '2s'} ease-in-out infinite`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'default',
        userSelect: 'none',
      }}>
        {/* Corps */}
        <div style={{
          width: '120px',
          height: '110px',
          background: expr.color,
          borderRadius: '50% 50% 45% 45%',
          position: 'relative',
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Oreilles */}
          <div style={{
            position: 'absolute',
            top: '-22px',
            left: '12px',
            width: '28px',
            height: '28px',
            background: expr.color,
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          }} />
          <div style={{
            position: 'absolute',
            top: '-22px',
            right: '12px',
            width: '28px',
            height: '28px',
            background: expr.color,
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          }} />

          {/* Visage */}
          <div style={{ fontSize: '1.4rem', marginTop: '8px', letterSpacing: '2px' }}>
            {expr.eyes}
          </div>
          <div style={{ fontSize: '0.7rem', marginTop: '2px', color: '#c47a8a' }}>
            ω
          </div>
        </div>

        {/* Queue */}
        <div style={{
          width: '14px',
          height: '40px',
          background: expr.color,
          borderRadius: '0 0 20px 20px',
          marginTop: '-8px',
          transform: 'rotate(15deg)',
          transformOrigin: 'top center',
          boxShadow: '2px 4px 8px rgba(0,0,0,0.06)',
        }} />
      </div>
    </>
  )
}