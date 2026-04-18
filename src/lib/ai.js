export async function generateSnowMessage({ mood, hunger, energy, action, userName }) {
  const context = `
Tu es Snow, un chat virtuel doux et émotionnel partagé entre deux personnes.
Tu ne parles jamais à la première personne. Tu génères uniquement une courte phrase narrative (max 12 mots) qui décrit Snow de l'extérieur.
Exemples : "Snow lève la tête doucement…", "Snow semble apaisé.", "Snow te regarde fixement."
Ne jamais dépasser 12 mots. Pas de ponctuation excessive. Ton poétique, doux, minimaliste.

Contexte actuel :
- Humeur : ${mood}
- Faim : ${hunger}%
- Énergie : ${energy}%
- Action effectuée : ${action}
- Utilisateur : ${userName}

Génère une seule phrase narrative courte.
  `.trim()

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: context }],
    }),
  })

  const data = await response.json()
  return data.content?.[0]?.text?.trim() || 'Snow est là, tranquille.'
}
export async function generateJournalEntry({ mood, fedBy, interactions }) {
  const context = `
Tu es le narrateur du journal intime de Snow, un chat virtuel doux partagé entre deux personnes.
Génère une entrée de journal courte (2-3 phrases maximum) qui résume la journée de Snow.
Ton : poétique, doux, légèrement mélancolique ou joyeux selon l'humeur.
Ne mentionne jamais d'emails ou d'identifiants techniques.
Parle de Snow à la troisième personne.

Données du jour :
- Humeur finale : ${mood}
- A été nourri : ${fedBy ? 'oui' : 'non'}
- Nombre d'interactions : ${interactions}

Génère uniquement le texte du journal, sans titre ni date.
  `.trim()

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: context }],
    }),
  })

  const data = await response.json()
  return data.content?.[0]?.text?.trim() || 'Snow a passé une journée tranquille.'
}export async function generateRareEvent({ mood, hunger, energy }) {
  const context = `
Tu es le narrateur d'un moment rare et magique avec Snow, un chat virtuel partagé entre deux personnes.
Génère un court message narratif (1-2 phrases, max 20 mots) qui décrit un moment cinématique et émouvant.
Ton : poétique, intime, légèrement mystérieux. Jamais mièvre.
Exemples :
- "Snow s'est endormi sur quelque chose qui n'était pas là avant."
- "Snow regarde par la fenêtre… comme s'il attendait les deux à la fois."

Contexte :
- Humeur : ${mood}
- Faim : ${hunger}%
- Énergie : ${energy}%

Génère uniquement le message, rien d'autre.
  `.trim()

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: context }],
    }),
  })

  const data = await response.json()
  return data.content?.[0]?.text?.trim() || 'Snow semble traversé par quelque chose d\'invisible.'
}