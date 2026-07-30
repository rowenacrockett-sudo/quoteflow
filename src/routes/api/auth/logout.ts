/**
 * POST /api/auth/logout
 * Invalidate the current session (client-side token removal)
 * Note: With JWT, logout is handled client-side by removing the token.
 * This endpoint exists for API consistency and future token blacklisting.
 */
import { createRoute, json } from "@tanstack/react-start";

export const LogoutRoute = createRoute({
  method: "post",
  path: "/api/auth/logout",
  handler: async () => {
    // With JWT, the client simply discards the token.
    // For future enhancement, we could implement token blacklisting.
    return json({ success: true, message: "Logged out successfully" });
  },
});
