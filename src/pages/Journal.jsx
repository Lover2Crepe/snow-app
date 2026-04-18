import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const moodEmojis = {
  happy: '😽',
  playful: '🐾',
  sleepy: '😴',
  needy: '🥺',
  grumpy: '😾',
  sad: '💔',
}

export default function Journal({ onBack }) {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchJournal() {
      const { data } = await supabase
        .from('journal')
        .select('*')
        .order('date', { ascending: false })
        .limit(30)
      setEntries(data || [])
      setLoading(false)
    }
    fetchJournal()
  }, [])

  function formatDate(dateStr) {
    const date = new Date(dateStr)
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    })
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.back} onClick={onBack}>← Retour</button>
        <h2 style={styles.title}>📖 Journal de Snow</h2>
      </div>

      {loading && <p style={styles.empty}>Chargement…</p>}

      {!loading && entries.length === 0 && (
        <p style={styles.empty}>Pas encore d'entrées.</p>
      )}

      <div style={styles.list}>
        {entries.map(entry => (
          <div key={entry.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.emoji}>{moodEmojis[entry.mood] || '🐾'}</span>
              <span style={styles.date}>{formatDate(entry.date)}</span>
              {entry.was_fed && <span style={styles.fedBadge}>🍚 Nourri</span>}
            </div>
            <p style={styles.summary}>{entry.summary}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fef6fb 0%, #eef4ff 100%)',
    padding: '40px 20px',
    fontFamily: "'Segoe UI', sans-serif",
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
  },
  header: {
    width: '100%',
    maxWidth: '400px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  back: {
    background: 'none',
    border: 'none',
    color: '#9b8ec4',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: '600',
  },
  title: {
    color: '#7c6fcd',
    fontSize: '1.4rem',
    margin: 0,
  },
  list: {
    width: '100%',
    maxWidth: '400px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  card: {
    background: 'white',
    borderRadius: '18px',
    padding: '18px 20px',
    boxShadow: '0 4px 16px rgba(180,160,210,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  emoji: {
    fontSize: '1.3rem',
  },
  date: {
    color: '#7c6fcd',
    fontWeight: '600',
    fontSize: '0.9rem',
    flex: 1,
    textTransform: 'capitalize',
  },
  fedBadge: {
    fontSize: '0.75rem',
    background: '#fef0f5',
    color: '#e07090',
    padding: '2px 8px',
    borderRadius: '8px',
  },
  summary: {
    color: '#888',
    fontSize: '0.9rem',
    lineHeight: '1.5',
    margin: 0,
    fontStyle: 'italic',
  },
  empty: {
    color: '#bbb',
    fontStyle: 'italic',
  },
}