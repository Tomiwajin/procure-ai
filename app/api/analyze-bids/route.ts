import { generateText } from "ai"

export async function POST(req: Request) {
  const { solicitation, bids } = await req.json()

  const bidsInfo = bids
    .map(
      (bid: any, index: number) => `
Bid ${index + 1}: ${bid.vendor}
- Amount: $${bid.amount.toLocaleString()}
- Timeline: ${bid.timeline}
- Score: ${bid.score}/100
- Strengths: ${bid.strengths.join(", ")}
- Concerns: ${bid.concerns.join(", ")}
`,
    )
    .join("\n")

  const { text } = await generateText({
    model: "openai/gpt-4o-mini",
    prompt: `You are an expert procurement analyst for government housing agencies. Analyze the following bids and provide comprehensive insights.

Solicitation: ${solicitation.title}
Budget: $${solicitation.budget.toLocaleString()}

Submitted Bids:
${bidsInfo}

Provide a detailed analysis including:
1. Overall bid landscape and competitiveness
2. Best value recommendation with justification
3. Key differentiators between top candidates
4. Risk assessment for each bid
5. Final recommendation for award decision

Be objective, data-driven, and consider both cost and quality factors. Format your response in clear paragraphs.`,
    maxOutputTokens: 1500,
    temperature: 0.7,
  })

  return Response.json({ insights: text })
}
