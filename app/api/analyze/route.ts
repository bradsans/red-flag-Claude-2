import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import { demoFlags, demoSummary } from '@/lib/demo-data';
import type { AnalysisRequest } from '@/lib/types';

const apiKey = process.env.ANTHROPIC_API_KEY;
const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-20250514';

const SYSTEM_PROMPT = `You are Red Flag, a business intelligence analysis engine. You analyze brand data and return exactly 5 ranked "red flags" — the highest-leverage opportunities where a business is leaving value on the table.

You must return ONLY valid JSON with no markdown formatting, no backticks, no preamble. Just raw JSON.

Your analysis must be:
- Specific to the brand context given (never generic)
- Strategically crisp and brutally honest
- Backed by plausible evidence and data patterns
- Actionable with concrete next steps

Response shape:
{
  "summary": "One-sentence executive summary of the overall analysis",
  "flags": [
    {
      "id": 1,
      "title": "Short, punchy headline of the issue (max 12 words)",
      "category": "One of: Retention, Conversion, CX, Revenue, Strategy, Product, Operations",
      "owner": "Who owns this — e.g. Product, Marketing, CX, Leadership",
      "horizon": "One of: Immediate, Next quarter, Watch",
      "score": 85,
      "summary": "2-3 sentence summary of the issue",
      "why": "2-3 sentences explaining why this matters — focus on the cross-source pattern and business impact",
      "actions": [
        { "title": "Action headline (imperative, max 8 words)", "reason": "One sentence explaining why this action matters" }
      ],
      "evidence": ["Specific data point or pattern"],
      "sources": [
        { "name": "Source name", "rank": 1, "mentions": "31%", "trend": "↑ 9pts" }
      ],
      "breakdown": [
        { "label": "Cross-source agreement", "value": 85 },
        { "label": "Severity", "value": 80 },
        { "label": "Revenue leverage", "value": 90 },
        { "label": "Recency", "value": 75 }
      ],
      "quotes": ["Plausible customer verbatim in first person"]
    }
  ]
}

Rules:
- Exactly 5 flags, ranked by composite score descending
- Scores between 60 and 95 — never 100, never below 55
- 3 actions per flag
- 3 evidence points per flag
- 3-4 sources per flag
- Exactly 4 breakdown metrics per flag (Cross-source agreement, Severity, Revenue leverage, Recency)
- 3 customer quotes per flag
- Horizons: top 1-2 flags should be "Immediate", middle 1-2 "Next quarter", bottom 1 "Watch"
- If uploaded data is provided, reference it specifically in evidence and sources
- Trend arrows: use ↑ for increasing, ↓ for decreasing, or "Flat"/"Stable"`;

export async function POST(request: Request) {
  const body: AnalysisRequest = await request.json();

  // If no API key, return demo data
  if (!apiKey) {
    return NextResponse.json({
      summary: demoSummary,
      flags: demoFlags,
    });
  }

  try {
    const client = new Anthropic({ apiKey });

    // Build the user message with all context
    const uploadSummary =
      body.uploads && body.uploads.length > 0
        ? body.uploads
            .map((u) => {
              if (u.content) {
                return `--- File: ${u.name} (${u.type}) ---\n${u.content}\n--- End file ---`;
              }
              return `[File attached: ${u.name} (${u.type}) — content not parsed]`;
            })
            .join('\n\n')
        : 'No files uploaded.';

    const userMessage = `Analyze this brand and return your red flag analysis as JSON.

Brand name: ${body.brandName || 'Not provided'}
Website: ${body.website || 'Not provided'}
Goal: ${body.goal || 'Not provided'}
Additional context: ${body.context || 'None'}

Uploaded data:
${uploadSummary}

Remember: return ONLY valid JSON, no markdown, no backticks.`;

    const response = await client.messages.create({
      model,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
    });

    // Extract text from response
    const text = response.content
      .filter((block): block is Anthropic.TextBlock => block.type === 'text')
      .map((block) => block.text)
      .join('');

    // Clean and parse — strip any accidental markdown fencing
    const clean = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    const parsed = JSON.parse(clean);

    // Validate structure
    if (!parsed.flags || !Array.isArray(parsed.flags) || parsed.flags.length === 0) {
      throw new Error('Invalid response structure: missing flags array');
    }

    // Ensure IDs are set
    const flags = parsed.flags.map(
      (flag: Record<string, unknown>, index: number) => ({
        ...flag,
        id: flag.id || index + 1,
      })
    );

    return NextResponse.json({
      summary: parsed.summary || demoSummary,
      flags,
    });
  } catch (error) {
    console.error('Red Flag analysis error:', error);

    // Return demo data as fallback on any error
    return NextResponse.json({
      summary: demoSummary,
      flags: demoFlags,
      _error: error instanceof Error ? error.message : 'Analysis failed',
    });
  }
}
