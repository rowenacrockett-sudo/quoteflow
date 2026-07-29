/**
 * GET /api/proposals - List proposals with filtering/pagination
 * POST /api/proposals - Create a new proposal
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { verifyToken, extractTokenFromHeader, getUserById } from "~/lib/auth";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

// Extend db.query to return proper types
function queryProposals(
  userId: string,
  status: string | null,
  page: number,
  limit: number
) {
  const offset = (page - 1) * limit;

  let query = `
    SELECT id, title, status, client_name, client_email, client_company,
           created_at, updated_at, sent_at, viewed_at, signed_at
    FROM proposals
    WHERE user_id = ?
  `;
  const params: (string | number)[] = [userId];

  if (status && status !== "all") {
    query += " AND status = ?";
    params.push(status);
  }

  query += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
  params.push(limit, offset);

  return db.query(query).all(...params);
}

function countProposals(userId: string, status: string | null) {
  let query = "SELECT COUNT(*) as total FROM proposals WHERE user_id = ?";
  const params: string[] = [userId];

  if (status && status !== "all") {
    query += " AND status = ?";
    params.push(status);
  }

  const result = db.query(query).get(...params) as { total: number };
  return result.total;
}

export const ProposalsListRoute = createRoute({
  method: "get",
  path: "/api/proposals",
  loader: async ({ request }) => {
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

      const url = new URL(request.url);
      const status = url.searchParams.get("status") || "all";
      const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10));
      const limit = Math.min(100, Math.max(1, parseInt(url.searchParams.get("limit") || "20", 10)));

      const proposals = queryProposals(payload.userId, status, page, limit);
      const total = countProposals(payload.userId, status);

      return json({
        proposals,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      });
    } catch (error) {
      console.error("[Proposals] List error:", error);
      return json({ error: "Internal server error" }, { status: 500 });
    }
  },
});
