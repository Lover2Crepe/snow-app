const moodLabels = {
  happy: '😽 Heureux',
  playful: '🐾 Joueur',
  sleepy: '😴 Endormi',
  needy: '🥺 Câlin',
  grumpy: '😾 Grognon',
  sad: '💔 Triste',
}

function Bar({ value, color }) {
  return (
    <div style={{
      width: '100%',
      height: '8px',
      background: '#f0eaf8',
      borderRadius: '8px',
      overflow: 'hidden',
    }}>
      <div style={{
        width: `${value}%`,
        height: '100%',
        background: color,
        borderRadius: '8px',
        transition: 'width 0.6s ease',
      }} />
    </div>
  )
}

export default function StatusPanel({ petState }) {
  if (!petState) return null

  return (
    <div style={styles.container}>
      <div style={styles.moodBadge}>
        {moodLabels[petState.mood] || '😽 Heureux'}
      </div>

      <div style={styles.row}>
        <span style={styles.label}>🍚 Faim</span>
        <Bar value={petState.hunger} color="#f9a8c9" />
        <span style={styles.value}>{petState.hunger}%</span>
      </div>

      <div style={styles.row}>
        <span style={styles.label}>✨ Énergie</span>
        <Bar value={petState.energy} color="#a8c8f9" />
        <span style={styles.value}>{petState.energy}%</span>
      </div>
    </div>
  )
}

const styles = {
  container: {
    background: 'white',
    borderRadius: '20px',
    padding: '20px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    boxShadow: '0 4px 20px rgba(180,160,210,0.1)',
    width: '100%',
    maxWidth: '320px',
    boxSizing: 'border-box',
  },
  moodBadge: {
    textAlign: 'center',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#7c6fcd',
    background: '#f4f0fc',
    borderRadius: '12px',
    padding: '8px',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  label: {
    fontSize: '0.85rem',
    color: '#aaa',
    minWidth: '70px',
  },
  value: {
    fontSize: '0.8rem',
    color: '#bbb',
    minWidth: '32px',
    textAlign: 'right',
  },
}