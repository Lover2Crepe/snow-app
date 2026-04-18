import { supabase } from './supabase'
import { generateJournalEntry } from './ai'

export async function saveTodayJournal(petState) {
  const today = new Date().toISOString().split('T')[0]

  // Vérifier si une entrée existe déjà aujourd'hui
  const { data: existing } = await supabase
    .from('journal')
    .select('id')
    .eq('date', today)
    .single()

  if (existing) return // déjà sauvegardé aujourd'hui

  // Compter les interactions du jour
  const { count } = await supabase
    .from('interactions')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', today)

  const summary = await generateJournalEntry({
    mood: petState.mood,
    fedBy: petState.last_fed_at?.startsWith(today),
    interactions: count || 0,
  })

  await supabase.from('journal').insert({
    date: today,
    mood: petState.mood,
    summary,
    was_fed: !!petState.last_fed_at?.startsWith(today),
    fed_by: petState.last_fed_by,
  })
}