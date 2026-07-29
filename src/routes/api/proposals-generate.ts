/**
 * POST /api/proposals/generate - Generate a new proposal with AI
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { verifyToken, extractTokenFromHeader } from "~/lib/auth";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const ProposalsGenerateRoute = createRoute({
  method: "post",
  path: "/api/proposals/generate",
  handler: async ({ request }) => {
    try {
      // Auth check
      const authHeader = request.headers.get("Authorization");
      const token = extractTokenFromHeader(authHeader);
      if (!token) {
        return json({ error: "Authentication required" }, { status: 401 });
      }
      const payload = await verifyToken(token);
      if (!payload) {
        return json({ error: "Invalid or expired token" }, { status: 401 });
      }

      const body = await request.json();
      const {
        title,
        client_name,
        client_email,
        client_company,
        scope_notes,
        deliverables,
        pricing_items,
        timeline,
        additional_notes,
      } = body;

      // Validate required fields
      if (!title || !client_name || !client_email) {
        return json(
          { error: "title, client_name, and client_email are required" },
          { status: 400 }
        );
      }

      // Generate proposal ID
      const id = (
        db.query("SELECT lower(hex(randomblob(16))) as id").get() as { id: string }
      ).id;

      // Build AI prompt based on PRD Section 8
      const prompt = `You are a professional proposal writer. Generate a proposal based on the following project details.

PROJECT TITLE: ${title}
CLIENT: ${client_name}
CLIENT COMPANY: ${client_company || "N/A"}

SCOPE OF WORK:
${scope_notes || "Not provided"}

DELIVERABLES:
${(deliverables || []).map((d: string) => `- ${d}`).join("\n") || "Not provided"}

PRICING:
${(pricing_items || [])
  .map((p: { description: string; amount: number }) => `- ${p.description}: $${p.amount}`)
  .join("\n") || "Not provided"}

TIMELINE:
${timeline || "Not provided"}

ADDITIONAL NOTES:
${additional_notes || "None"}

Generate a professional proposal in this JSON format:
{
  "header": { "projectTitle": "...", "clientName": "...", "proposalDate": "...", "validUntil": "..." },
  "executiveSummary": "...",
  "scopeOfWork": "...",
  "deliverables": ["..."],
  "pricing": [{ "description": "...", "amount": 0 }],
  "total": 0,
  "timeline": "...",
  "termsAndConditions": "...",
  "nextSteps": "..."
}

Use professional language. Be specific but concise. The pricing total should equal the sum of all pricing items.`;

      // Call AI API (placeholder - in production this would call OpenAI/Claude)
      let generatedContent;
      try {
        const aiResponse = await fetch(
          "https://api.openai.com/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${process.env.OPENAI_API_KEY || ""}`,
            },
            body: JSON.stringify({
              model: "gpt-4o",
              messages: [{ role: "user", content: prompt }],
              temperature: 0.7,
            }),
          }
        );

        if (aiResponse.ok) {
          const data = await aiResponse.json();
          generatedContent = JSON.parse(data.choices[0].message.content);
        } else {
          throw new Error("AI API error");
        }
      } catch {
        // AI call failed or not configured, use fallback content
        const total = (pricing_items || []).reduce(
          (sum: number, p: { amount: number }) => sum + (p.amount || 0),
          0
        );
        generatedContent = {
          header: {
            projectTitle: title,
            clientName: client_name,
            proposalDate: new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
            validUntil: new Date(
              Date.now() + 30 * 24 * 60 * 60 * 1000
            ).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
          },
          executiveSummary: `This proposal outlines the scope of work, deliverables, and investment for ${title}. We look forward to partnering with ${client_name} at ${client_company || "your organization"} to deliver exceptional results.`,
          scopeOfWork: scope_notes || "To be discussed and finalized upon agreement.",
          deliverables: deliverables || ["Deliverable 1"],
          pricing:
            pricing_items ||
            [{ description: "Professional Services", amount: total }],
          total: total,
          timeline: timeline || "To be determined based on project scope.",
          termsAndConditions:
            "1. This proposal is valid for 30 days from the date issued.\n2. A 50% deposit is required to begin work.\n3. Final payment is due upon completion.",
          nextSteps:
            "1. Review and approve this proposal\n2. Sign the agreement\n3. Schedule a kickoff meeting",
        };
      }

      // Save proposal to database
      db.query(
        `INSERT INTO proposals (
          id, user_id, title, client_name, client_email, client_company,
          scope_notes, deliverables, pricing_items, timeline, additional_notes,
          generated_content, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')`
      ).run(
        id,
        payload.userId,
        title,
        client_name,
        client_email,
        client_company || "",
        scope_notes || "",
        JSON.stringify(deliverables || []),
        JSON.stringify(pricing_items || []),
        timeline || "",
        additional_notes || "",
        JSON.stringify(generatedContent)
      );

      return json({
        id,
        generated_content: generatedContent,
      });
    } catch (error) {
      console.error("[Proposals] Generate error:", error);
      return json({ error: "Failed to generate proposal" }, { status: 500 });
    }
  },
});
