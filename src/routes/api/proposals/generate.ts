/**
 * POST /api/proposals/generate - Generate a proposal using AI
 * 
 * This endpoint takes project details and returns AI-generated proposal content.
 * Implements retry logic with exponential backoff.
 * Enforces the 3-proposal free tier limit.
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { verifyToken, extractTokenFromHeader } from "~/lib/auth";
import { generateProposal, type ProposalGenerationInput } from "~/lib/ai";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const ProposalGenerateRoute = createRoute({
  method: "post",
  path: "/api/proposals/generate",
  handler: async ({ request }) => {
    try {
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
          { error: "Title, client name, and client email are required" },
          { status: 400 }
        );
      }

      // Check proposal limit for free users
      const user = db
        .query(`SELECT plan, trial_proposals_used FROM users WHERE id = ?`)
        .get(payload.userId) as {
          plan: string;
          trial_proposals_used: number;
        } | undefined;

      if (!user) {
        return json({ error: "User not found" }, { status: 404 });
      }

      // Enforce 3-proposal free tier limit
      if (user.plan === "free" && user.trial_proposals_used >= 3) {
        return json(
          {
            error: "Free tier limit reached",
            message: "You have used all 3 free proposals. Please upgrade to continue.",
            upgrade_required: true,
          },
          { status: 403 }
        );
      }

      // Create proposal record first
      const proposalId = (
        db.query("SELECT lower(hex(randomblob(16))) as id").get() as {
          id: string;
        }
      ).id;

      db.query(
        `INSERT INTO proposals (
          id, user_id, title, client_name, client_email, client_company,
          scope_notes, deliverables, pricing_items, timeline, additional_notes,
          status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', datetime('now'), datetime('now'))`
      ).run(
        proposalId,
        payload.userId,
        title,
        client_name,
        client_email,
        client_company || null,
        scope_notes || null,
        deliverables ? JSON.stringify(deliverables) : null,
        pricing_items ? JSON.stringify(pricing_items) : null,
        timeline || null,
        additional_notes || null
      );

      // Generate proposal using AI
      const input: ProposalGenerationInput = {
        title,
        client_name,
        client_email,
        client_company,
        scope_notes,
        deliverables,
        pricing_items,
        timeline,
        additional_notes,
      };

      let generatedContent;
      let aiModel = "gpt-4o";

      try {
        const result = await generateProposal(input);
        generatedContent = result;
      } catch (aiError) {
        console.error("[AI] Generation failed:", aiError);

        // Delete the proposal record if AI generation failed
        db.query(`DELETE FROM proposals WHERE id = ?`).run(proposalId);

        const errorMessage =
          aiError instanceof Error ? aiError.message : "AI generation failed";

        return json(
          {
            error: "Proposal generation failed",
            message: errorMessage,
            retry: true,
          },
          { status: 500 }
        );
      }

      // Update proposal with generated content
      db.query(
        `UPDATE proposals 
         SET generated_content = ?, ai_model = ?, updated_at = datetime('now')
         WHERE id = ?`
      ).run(JSON.stringify(generatedContent), aiModel, proposalId);

      // Increment trial proposal count if free user
      if (user.plan === "free") {
        db.query(
          `UPDATE users SET trial_proposals_used = trial_proposals_used + 1 WHERE id = ?`
        ).run(payload.userId);
      }

      // Get the created proposal
      const proposal = db
        .query(`SELECT * FROM proposals WHERE id = ?`)
        .get(proposalId);

      return json({
        id: proposalId,
        generated_content: generatedContent,
        proposal,
        usage: {
          proposals_used:
            user.plan === "free" ? user.trial_proposals_used + 1 : null,
          limit: user.plan === "free" ? 3 : null,
        },
      });
    } catch (error) {
      console.error("[Proposals] Generate error:", error);
      return json({ error: "Internal server error" }, { status: 500 });
    }
  },
});
