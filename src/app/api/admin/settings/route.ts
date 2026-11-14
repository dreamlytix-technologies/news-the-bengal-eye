import { ok, readJson, requirePermission, route } from "@/lib/api";
import { getSettings, saveSettings } from "@/lib/services/site";
import type { SiteSettings } from "@/types";

// GET /api/admin/settings — full settings document.
export const GET = route(async () => {
  await requirePermission("settings");
  return ok({ settings: await getSettings() });
});

// PUT /api/admin/settings — partial update; unknown keys are ignored.
export const PUT = route(async (req) => {
  await requirePermission("settings");
  return ok({ settings: await saveSettings(await readJson<Partial<SiteSettings>>(req)) });
});
