export const dynamic = "force-dynamic";

import createApp from "@genkit-ai/next";
import { ai } from "@/ai/genkit";
import "@/ai/dev"; // Import flows for side effects

const handler = createApp({
  ai,
});

export { handler as GET, handler as POST };
