import { generateText } from "ai"

export async function POST(req: Request) {
  const { field, context, prompt } = await req.json()

  const systemPrompts: Record<string, string> = {
    description: `You are an expert in writing government procurement solicitations. Generate a clear, professional project description based on the user's input. Include scope, objectives, and relevant background information. Keep it concise but comprehensive.`,
    requirements: `You are an expert in procurement requirements. Generate detailed technical requirements, qualifications, and certifications needed for this project. Be specific and include industry standards where applicable.`,
    evaluation: `You are an expert in bid evaluation. Generate fair and comprehensive evaluation criteria. Include weighted factors like price, technical approach, experience, and past performance. Make it objective and measurable.`,
    terms: `You are an expert in government contracts. Generate standard terms and conditions including payment terms, contract duration, insurance requirements, and compliance obligations. Keep it professional and legally sound.`,
  }

  const contextInfo = `
Project Title: ${context.title || "Not specified"}
Category: ${context.category || "Not specified"}
Budget: $${context.budget || "Not specified"}
Deadline: ${context.deadline || "Not specified"}
`

  const { text } = await generateText({
    model: "openai/gpt-4o-mini",
    prompt: `${systemPrompts[field]}

Context:
${contextInfo}

User Request: ${prompt}

Generate the ${field} section for this procurement solicitation. Be professional, clear, and thorough.`,
    maxOutputTokens: 1000,
    temperature: 0.7,
  })

  return Response.json({ text })
}
