// Correct import for Auth.js Next.js middleware
import { withAuth } from "@auth/nextjs";

export default withAuth();

export const config = {
  // This tells the middleware to ONLY protect routes that start with /admin
  matcher: ["/admin/:path*"],
};