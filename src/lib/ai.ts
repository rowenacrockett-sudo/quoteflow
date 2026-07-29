/**
 * QuoteFlow AI Generation Module
 * Handles AI proposal generation with OpenAI GPT-4o
 * Implements retry logic with exponential backoff
 */

import OpenAI from "openai";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const MAX_RETRIES = 2;
const INITIAL_DELAY_MS = 1000;

export interface ProposalGenerationInput {
  title: string;
  client_name: string;
  client_email: string;
  client_company?: string;
  scope_notes?: string;
  deliverables?: string[];
  pricing_items?: { description: string; amount: number }[];
  timeline?: string;
  additional_notes?: string;
}

export interface GeneratedProposal {
  header: {
    projectTitle: string;
    clientName: string;
    proposalDate: string;
  };
  executiveSummary: string;
  scopeOfWork: string;
  deliverables: string[];
  pricing: { description: string; amount: number }[];
  total: number;
  timeline: string;
  termsAndConditions: string;
  nextSteps: string;
}

/**
 * Sleep for a given number of milliseconds
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Calculate delay with exponential backoff
 */
function getRetryDelay(attempt: number): number {
  return INITIAL_DELAY_MS * Math.pow(2, attempt);
}

/**
 * Build the prompt for proposal generation based on PRD Section 8
 */
function buildPrompt(input: ProposalGenerationInput): string {
  const deliverablesStr = input.deliverables?.length
    ? input.deliverables.join("\n")
    : "Not specified";

  const pricingStr = input.pricing_items?.length
    ? input.pricing_items
        .map((item) => `- ${item.description}: $${item.amount}`)
        .join("\n")
    : "Not specified";

  const total =
    input.pricing_items?.reduce((sum, item) => sum + item.amount, 0) || 0;

  return `You are a professional proposal writer for service businesses. Generate a polished, high-converting proposal in JSON format based on the following project details.

PROJECT TITLE: ${input.title}
CLIENT: ${input.client_name}${input.client_company ? ` (${input.client_company})` : ""}

SCOPE OF WORK:
${input.scope_notes || "To be defined based on project requirements."}

DELIVERABLES:
${deliverablesStr}

PRICING:
${pricingStr}
TOTAL: $${total}

TIMELINE:
${input.timeline || "To be determined based on project scope."}

ADDITIONAL NOTES:
${input.additional_notes || "None"}

Generate a professional proposal in JSON format with the following structure:
{
  "header": { "projectTitle": "...", "clientName": "...", "proposalDate": "YYYY-MM-DD" },
  "executiveSummary": "2-3 sentence summary of the project",
  "scopeOfWork": "Detailed scope description",
  "deliverables": ["Deliverable 1", "Deliverable 2"],
  "pricing": [{ "description": "...", "amount": 0 }],
  "total": 0,
  "timeline": "Timeline description",
  "termsAndConditions": "Payment terms and conditions",
  "nextSteps": "Next steps for the client"
}

Use professional language. Be specific but not overly verbose. The pricing total must equal the sum of all pricing items. Today's date is ${new Date().toISOString().split("T")[0]}.`;
}

/**
 * Generate a proposal using OpenAI GPT-4o with retry logic
 */
export async function generateProposal(
  input: ProposalGenerationInput
): Promise<GeneratedProposal> {
  if (!OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }

  const client = new OpenAI({ apiKey: OPENAI_API_KEY });

  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const completion = await client.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content:
              "You are a professional proposal writer. Always respond with valid JSON only, no markdown or additional text.",
          },
          {
            role: "user",
            content: buildPrompt(input),
          },
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 2000,
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new Error("No content received from OpenAI");
      }

      const parsed = JSON.parse(content) as GeneratedProposal;

      // Validate the response has required fields
      if (
        !parsed.header ||
        !parsed.executiveSummary ||
        !parsed.scopeOfWork
      ) {
        throw new Error("Invalid response structure from OpenAI");
      }

      // Calculate and validate total
      const calculatedTotal = parsed.pricing.reduce(
        (sum, item) => sum + item.amount,
        0
      );
      parsed.total = calculatedTotal;

      return parsed;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      // Don't retry on final attempt or on certain errors
      if (attempt === MAX_RETRIES) {
        break;
      }

      // Don't retry on JSON parse errors - they're unlikely to succeed on retry
      if (lastError.message.includes("JSON")) {
        throw lastError;
      }

      console.log(
        `[AI] Generation attempt ${attempt + 1} failed: ${lastError.message}. Retrying...`
      );

      // Exponential backoff
      await sleep(getRetryDelay(attempt));
    }
  }

  throw lastError || new Error("Failed to generate proposal after retries");
}
