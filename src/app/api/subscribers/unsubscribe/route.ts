import { ok, readJson, route, str } from "@/lib/api";
import { SubscriberModel } from "@/models/Misc";

// POST /api/subscribers/unsubscribe { email }
export const POST = route(async (req) => {
  const email = str((await readJson(req)).email, 120).toLowerCase();
  await SubscriberModel.updateOne({ email }, { $set: { status: "unsubscribed" } });
  return ok({ status: "unsubscribed" });
});
