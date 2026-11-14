import { ok, route } from "@/lib/api";
import { getSettings } from "@/lib/services/site";

// GET /api/settings — public site settings (admin-only fields stripped).
export const GET = route(async () => {
  const { adminEmail, emailOnComment, emailOnSubscriber, weeklyDigest, ...pub } = await getSettings();
  void adminEmail;
  void emailOnComment;
  void emailOnSubscriber;
  void weeklyDigest;
  return ok(pub);
});
