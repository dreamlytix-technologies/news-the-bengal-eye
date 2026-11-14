import { ApiError, clientIp, ok, rateLimit, readJson, route, str } from "@/lib/api";
import { SubscriberModel } from "@/models/Misc";

// POST /api/subscribers { email } — newsletter signup (re-activates an unsubscribed address).
export const POST = route(async (req) => {
  rateLimit(`subscribe:${clientIp(req)}`, 5, 10 * 60_000);
  const email = str((await readJson(req)).email, 120).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "সঠিক ইমেল ঠিকানা দিন");
  const existing = await SubscriberModel.findOne({ email });
  if (existing?.status === "active") return ok({ status: "already-subscribed" });
  if (existing) {
    existing.status = "active";
    await existing.save();
  } else {
    await SubscriberModel.create({ email });
  }
  return ok({ status: "subscribed" }, { status: 201 });
});
