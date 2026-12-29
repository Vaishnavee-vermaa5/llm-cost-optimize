import OpenAI from 'openai'
import dotenv from 'dotenv'

dotenv.config()

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function analyzeWorkload(description: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `Extract AI workload information from the user's description.
Return only valid JSON with these fields:
{
  "provider": "OpenAI | Anthropic | Google | Unknown",
  "model": "string or Unknown",
  "monthlyRequests": number or null,
  "inputTokens": number or null,
  "outputTokens": number or null,
  "useCase": "string",
  "assumptions": ["string"]
}
Never invent missing numbers. Use null when information is missing.`
      },
      {
        role: 'user',
        content: description
      }
    ],
    response_format: { type: 'json_object' }
  })

  const firstChoice = response.choices[0]

  if (!firstChoice) {
    throw new Error('AI returned an empty response')
  }

 const content = firstChoice.message.content
  if(!content){
    throw new Error ("Ai returned an empty response")
  }

  return JSON.parse(content)
}