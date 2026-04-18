export default function RareEvent({ event, onDismiss }) {
  if (!event) return null

  return (
    <div style={styles.overlay}>
      <div style={styles.card}>
        <div style={styles.sparkles}>✨</div>
        <p style={styles.message}>{event.message}</p>
        <button style={styles.button} onClick={onDismiss}>
          Je vois…
        </button>
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(240, 230, 255, 0.7)',
    backdropFilter: 'blur(6px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    padding: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '28px',
    padding: '40px 32px',
    maxWidth: '320px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
    boxShadow: '0 16px 48px rgba(140,110,200,0.2)',
    textAlign: 'center',
  },
  sparkles: {
    fontSize: '2.5rem',
    animation: 'pulse 2s ease-in-out infinite',
  },
  message: {
    color: '#7c6fcd',
    fontSize: '1.15rem',
    lineHeight: '1.7',
    fontStyle: 'italic',
    margin: 0,
    fontWeight: '500',
  },
  button: {
    background: 'linear-gradient(135deg, #d4c6f9, #c9b8f0)',
    border: 'none',
    borderRadius: '14px',
    padding: '12px 32px',
    color: 'white',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
  },
}