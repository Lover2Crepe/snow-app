import { checkRareEvent, resolveEvent } from '../lib/events'
import RareEvent from '../components/RareEvent'
import Journal from './Journal'
import { saveTodayJournal } from '../lib/journal'
import { generateSnowMessage } from '../lib/ai'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import SnowCat from '../components/SnowCat'
import StatusPanel from '../components/StatusPanel'
import ActionButtons from '../components/ActionButtons'

export default function Home({ user }) {
  const [petState, setPetState] = useState(null)
  const [fedToday, setFedToday] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
const [showJournal, setShowJournal] = useState(false)
const [rareEvent, setRareEvent] = useState(null)

  useEffect(() => {
    fetchPetState()
  }, [])

  async function fetchPetState() {
  const { data } = await supabase
    .from('pet_state')
    .select('*')
    .single()
  if (data) {
    setPetState(data)
    checkFedToday(data)
    await saveTodayJournal(data)
    const event = await checkRareEvent(data)
if (event) setRareEvent(event)
    const msg = await generateSnowMessage({
      mood: data.mood,
      hunger: data.hunger,
      energy: data.energy,
      action: 'arrivée',
      userName: user.email,
    })
    setMessage(msg)
  }
}

  function checkFedToday(data) {
    if (!data.last_fed_at) return
    const lastFed = new Date(data.last_fed_at)
    const today = new Date()
    const sameDay =
      lastFed.getDate() === today.getDate() &&
      lastFed.getMonth() === today.getMonth() &&
      lastFed.getFullYear() === today.getFullYear()
    setFedToday(sameDay)
  }

  async function updatePetState(updates) {
    const { data } = await supabase
      .from('pet_state')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', petState.id)
      .select()
      .single()
    if (data) setPetState(data)
  }

  async function logInteraction(action) {
    await supabase.from('interactions').insert({
      user_id: user.id,
      action,
    })
  }

  async function handleFeed() {
  if (fedToday || loading) return
  setLoading(true)
  await updatePetState({
    hunger: 100,
    mood: 'happy',
    last_fed_by: user.id,
    last_fed_at: new Date().toISOString(),
  })
  await logInteraction('feed')
  setFedToday(true)
  const msg = await generateSnowMessage({
    mood: 'happy',
    hunger: 100,
    energy: petState.energy,
    action: 'nourrir',
    userName: user.email,
  })
  setMessage(msg)
  setLoading(false)
}

async function handlePet() {
  if (loading) return
  setLoading(true)
  const newEnergy = Math.min(100, (petState.energy || 50) + 10)
  await updatePetState({ energy: newEnergy, mood: 'happy' })
  await logInteraction('pet')
  const msg = await generateSnowMessage({
    mood: 'happy',
    hunger: petState.hunger,
    energy: newEnergy,
    action: 'câliner',
    userName: user.email,
  })
  setMessage(msg)
  setLoading(false)
}

async function handlePlay() {
  if (loading) return
  setLoading(true)
  const newEnergy = Math.max(0, (petState.energy || 50) - 15)
  const newMood = newEnergy < 20 ? 'sleepy' : 'playful'
  await updatePetState({ energy: newEnergy, mood: newMood })
  await logInteraction('play')
  const msg = await generateSnowMessage({
    mood: newMood,
    hunger: petState.hunger,
    energy: newEnergy,
    action: 'jouer',
    userName: user.email,
  })
  setMessage(msg)
  setLoading(false)
}async function handleDismissEvent() {
  if (rareEvent) await resolveEvent(rareEvent.id)
  setRareEvent(null)
}
if (showJournal) return <Journal onBack={() => setShowJournal(false)} />
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🐾 Snow</h2>

      <div style={styles.catWrapper}>
        <SnowCat mood={petState?.mood || 'happy'} />
      </div>

      {message && <p style={styles.message}>{message}</p>}

      <StatusPanel petState={petState} />

      <ActionButtons
        onFeed={handleFeed}
        onPet={handlePet}
        onPlay={handlePlay}
        fedToday={fedToday}
        loading={loading}
      />
<button style={styles.journalBtn} onClick={() => setShowJournal(true)}>
  📖 Journal
</button>
<RareEvent event={rareEvent} onDismiss={handleDismissEvent} />
      <button style={styles.logout} onClick={() => supabase.auth.signOut().then(() => window.location.reload())}>
        Déconnexion
      </button>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fef6fb 0%, #eef4ff 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 20px',
    gap: '24px',
    fontFamily: "'Segoe UI', sans-serif",
  },
  title: {
    color: '#7c6fcd',
    fontSize: '1.8rem',
    margin: 0,
  },
  catWrapper: {
    margin: '16px 0',
  },
  message: {
    color: '#9b8ec4',
    fontStyle: 'italic',
    fontSize: '0.95rem',
    textAlign: 'center',
    margin: 0,
  },
  logout: {
    marginTop: '16px',
    background: 'none',
    border: 'none',
    color: '#ccc',
    cursor: 'pointer',
    fontSize: '0.8rem',
  },
journalBtn: {
    background: 'none',
    border: '1px solid #c9b8f0',
    borderRadius: '20px',
    color: '#9b8ec4',
    padding: '8px 20px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
}