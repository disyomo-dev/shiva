import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'
import { SHIVA_ETHICS, SHIVA_FAST_MODEL } from '@/lib/ai'

export const maxDuration = 60

const MAX_MESSAGES = 30
const MAX_PAYLOAD_BYTES = 60_000

export async function POST(req: Request) {
  const raw = await req.text()
  if (raw.length > MAX_PAYLOAD_BYTES) {
    return Response.json({ error: 'Conversation is too long.' }, { status: 413 })
  }

  let messages: UIMessage[]
  try {
    messages = (JSON.parse(raw) as { messages: UIMessage[] }).messages
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return Response.json({ error: 'Invalid conversation.' }, { status: 400 })
  }

  const result = streamText({
    model: SHIVA_FAST_MODEL,
    system: `${SHIVA_ETHICS}
You help researchers with manuscript structure, academic writing, research methodology, choosing journals responsibly, understanding peer review and responding to reviewers. Keep answers concise and practical.`,
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}
