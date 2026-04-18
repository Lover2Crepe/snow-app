import { supabase } from './supabase'
import { generateRareEvent } from './ai'

// 15% de chance de déclencher un événement à chaque connexion
const RARE_EVENT_CHANCE = 0.15

export async function checkRareEvent(petState) {
  // Vérifier s'il y a déjà un événement actif non résolu
  const { data: active } = await supabase
    .from('events')
    .select('*')
    .eq('resolved', false)
    .order('triggered_at', { ascending: false })
    .limit(1)
    .single()

  if (active) return active // retourner l'événement existant

  // Lancer le dé
  if (Math.random() > RARE_EVENT_CHANCE) return null

  // Générer le message
  const message = await generateRareEvent({
    mood: petState.mood,
    hunger: petState.hunger,
    energy: petState.energy,
  })

  // Sauvegarder en base
  const { data: newEvent } = await supabase
    .from('events')
    .insert({ message })
    .select()
    .single()

  return newEvent
}

export async function resolveEvent(eventId) {
  await supabase
    .from('events')
    .update({ resolved: true })
    .eq('id', eventId)
}