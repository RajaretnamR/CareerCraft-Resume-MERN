/**
 * Groq API integration for AI-generated resume bullet points.
 * Model: llama-3.1-8b-instant (Mixtral was decommissioned — see console.groq.com/docs/deprecations)
 * Uses fetch for streaming responses.
 */
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL = 'llama-3.1-8b-instant'

/**
 * Generate professional resume bullet points for a work experience.
 * @param {string} jobTitle - Role title
 * @param {string} company - Company name
 * @param {string} [description] - Optional raw description for context
 * @returns {Promise<string>} Generated bullet points (markdown or plain text)
 */
export async function generateBulletPoints(jobTitle, company, description = '') {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY
  if (!apiKey) {
    console.warn('[Groq] No VITE_GROQ_API_KEY — returning placeholder')
    return `• Achieved measurable results as ${jobTitle} at ${company}\n• Collaborated with cross-functional teams\n• Drove key initiatives and delivered on goals`
  }

  const systemPrompt = `You are a professional resume writer. Output only 3-4 bullet points. Use action verbs, metrics where possible, and ATS-friendly language. No intro or outro text.`
  const userPrompt = `Write 3-4 professional resume bullet points for a ${jobTitle} at ${company}. Focus on impact, metrics, and achievements. Use action verbs. ATS optimized.${description ? ` Context: ${description}` : ''}`

  const body = {
    model: MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    stream: true,
    max_tokens: 512,
  }

  const res = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const errText = await res.text()
    console.error('[Groq] API error', res.status, errText)
    throw new Error(`Groq API error: ${res.status}`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let fullText = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    const chunk = decoder.decode(value, { stream: true })
    const lines = chunk.split('\n').filter((line) => line.startsWith('data: '))
    for (const line of lines) {
      const data = line.slice(6)
      if (data === '[DONE]') continue
      try {
        const parsed = JSON.parse(data)
        const content = parsed.choices?.[0]?.delta?.content
        if (content) fullText += content
      } catch (_) {
        // skip malformed chunks
      }
    }
  }

  console.log('[Groq] Generated bullet points length:', fullText.length)
  return fullText.trim() || `• Delivered impact as ${jobTitle} at ${company}`
}
