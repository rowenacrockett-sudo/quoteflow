/**
 * GET /api/me
 * Get the current authenticated user
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { verifyToken, extractTokenFromHeader, getUserById } from "~/lib/auth";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const MeRoute = createRoute({
  method: "get",
  path: "/api/me",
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

      const user = getUserById(db, payload.userId);
      if (!user) {
        return json({ error: "User not found" }, { status: 404 });
      }

      return json({ user });
    } catch (error) {
      console.error("[Auth] Me error:", error);
      return json({ error: "Internal server error" }, { status: 500 });
    }
  },
});
