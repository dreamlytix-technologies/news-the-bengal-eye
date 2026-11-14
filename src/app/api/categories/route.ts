import { ok, route } from "@/lib/api";
import { listCategories } from "@/lib/services/site";

// GET /api/categories — all categories with published-article counts.
export const GET = route(async () => ok({ items: await listCategories(true) }));
