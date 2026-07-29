/**
 * GET /api/proposals/:id - Get a single proposal
 * PATCH /api/proposals/:id - Update a proposal
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { verifyToken, extractTokenFromHeader } from "~/lib/auth";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const ProposalRoute = createRoute({
  method: "get",
  path: "/api/proposals/{id}",
  loader: async ({ request, params }) => {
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

      const proposalId = params.id;

      // Get proposal (only if user owns it)
      const proposal = db
        .query(
          `SELECT * FROM proposals WHERE id = ? AND user_id = ?`
        )
        .get(proposalId, payload.userId);

      if (!proposal) {
        return json({ error: "Proposal not found" }, { status: 404 });
      }

      return json({ proposal });
    } catch (error) {
      console.error("[Proposals] Get error:", error);
      return json({ error: "Internal server error" }, { status: 500 });
    }
  },
});

export const ProposalPatchRoute = createRoute({
  method: "patch",
  path: "/api/proposals/{id}",
  handler: async ({ request, params }) => {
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

      const proposalId = params.id;
      const body = await request.json();

      // Verify ownership
      const existing = db
        .query(`SELECT id FROM proposals WHERE id = ? AND user_id = ?`)
        .get(proposalId, payload.userId);

      if (!existing) {
        return json({ error: "Proposal not found" }, { status: 404 });
      }

      // Build update query dynamically based on provided fields
      const allowedFields = [
        "title",
        "status",
        "client_name",
        "client_email",
        "client_company",
        "scope_notes",
        "deliverables",
        "pricing_items",
        "timeline",
        "additional_notes",
        "generated_content",
        "ai_model",
        "signature_data",
      ];

      const updates: string[] = [];
      const values: (string | number)[] = [];

      for (const field of allowedFields) {
        if (body[field] !== undefined) {
          updates.push(`${field} = ?`);
          values.push(
            typeof body[field] === "object"
              ? JSON.stringify(body[field])
              : body[field]
          );
        }
      }

      if (updates.length === 0) {
        return json({ error: "No valid fields to update" }, { status: 400 });
      }

      updates.push("updated_at = datetime('now')");
      values.push(proposalId, payload.userId);

      db.query(
        `UPDATE proposals SET ${updates.join(", ")} WHERE id = ? AND user_id = ?`
      ).run(...values);

      // Get updated proposal
      const proposal = db
        .query(`SELECT * FROM proposals WHERE id = ?`)
        .get(proposalId);

      return json({ proposal });
    } catch (error) {
      console.error("[Proposals] Patch error:", error);
      return json({ error: "Internal server error" }, { status: 500 });
    }
  },
});
