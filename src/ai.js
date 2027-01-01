// Address of the Cloudflare Worker (see worker/README.md).
// Set it to '' to use only the built-in answers and Wikipedia.
export const AI_URL = 'https://portfolio-ai.techexplorerph.workers.dev'

export async function askAI(messages) {
  const response = await fetch(AI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
    signal: AbortSignal.timeout?.(20000),
  })
  const { text } = await response.json()
  if (!response.ok || !text) throw new Error(`AI returned ${response.status}`)
  return text
}
