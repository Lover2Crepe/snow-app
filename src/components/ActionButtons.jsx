export default function ActionButtons({ onFeed, onPet, onPlay, fedToday, loading }) {
  return (
    <div style={styles.container}>
      <button
        style={{ ...styles.button, ...(fedToday ? styles.disabled : styles.feed) }}
        onClick={onFeed}
        disabled={fedToday || loading}
      >
        {fedToday ? '✓ Nourri' : '🍚 Nourrir'}
      </button>
      <button
        style={{ ...styles.button, ...styles.pet }}
        onClick={onPet}
        disabled={loading}
      >
        🤍 Câliner
      </button>
      <button
        style={{ ...styles.button, ...styles.play }}
        onClick={onPlay}
        disabled={loading}
      >
        🎾 Jouer
      </button>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    gap: '10px',
    width: '100%',
    maxWidth: '320px',
    boxSizing: 'border-box',
  },
  button: {
    flex: 1,
    padding: '12px 8px',
    borderRadius: '14px',
    border: 'none',
    fontSize: '0.85rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
  },
  feed: { background: 'linear-gradient(135deg, #f9c6d0, #f9a8c9)', color: 'white' },
  pet: { background: 'linear-gradient(135deg, #d4c6f9, #c9b8f0)', color: 'white' },
  play: { background: 'linear-gradient(135deg, #c6e8f9, #a8c8f8)', color: 'white' },
  disabled: { background: '#eee', color: '#bbb', cursor: 'default' },
}