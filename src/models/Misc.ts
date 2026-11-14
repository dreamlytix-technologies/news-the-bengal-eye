import { Schema, model, models, type Model, type Types } from "mongoose";

/* ── Subscriber ─────────────────────────────────────────── */

export interface SubscriberDoc {
  _id: Types.ObjectId;
  email: string;
  status: "active" | "unsubscribed";
  createdAt: Date;
  updatedAt: Date;
}

const SubscriberSchema = new Schema<SubscriberDoc>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    status: { type: String, enum: ["active", "unsubscribed"], default: "active" },
  },
  { timestamps: true },
);

export const SubscriberModel: Model<SubscriberDoc> =
  (models.Subscriber as Model<SubscriberDoc>) || model<SubscriberDoc>("Subscriber", SubscriberSchema);

/* ── Media ──────────────────────────────────────────────── */

export interface MediaDoc {
  _id: Types.ObjectId;
  name: string;
  url: string;
  /** Path relative to /public when stored on local disk; empty for remote URLs. */
  storagePath: string;
  size: number;
  width: number;
  height: number;
  type: string;
  alt: string;
  uploadedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const MediaSchema = new Schema<MediaDoc>(
  {
    name: { type: String, required: true },
    url: { type: String, required: true },
    storagePath: { type: String, default: "" },
    size: { type: Number, default: 0 },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    type: { type: String, default: "image/jpeg" },
    alt: { type: String, default: "" },
    uploadedBy: { type: String, default: "" },
  },
  { timestamps: true },
);

export const MediaModel: Model<MediaDoc> = (models.Media as Model<MediaDoc>) || model<MediaDoc>("Media", MediaSchema);

/* ── Setting (single document, key = "site") ────────────── */

export interface SettingDoc {
  _id: Types.ObjectId;
  key: string;
  value: Record<string, unknown>;
}

const SettingSchema = new Schema<SettingDoc>(
  {
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
);

export const SettingModel: Model<SettingDoc> =
  (models.Setting as Model<SettingDoc>) || model<SettingDoc>("Setting", SettingSchema);

/* ── DailyStat (one document per day, Asia/Kolkata) ─────── */

export type TrafficSource = "direct" | "search" | "social" | "referral" | "email";

export interface DailyStatDoc {
  _id: Types.ObjectId;
  day: string; // YYYY-MM-DD
  views: number;
  sources: Record<TrafficSource, number>;
}

const DailyStatSchema = new Schema<DailyStatDoc>({
  day: { type: String, required: true, unique: true },
  views: { type: Number, default: 0 },
  sources: {
    direct: { type: Number, default: 0 },
    search: { type: Number, default: 0 },
    social: { type: Number, default: 0 },
    referral: { type: Number, default: 0 },
    email: { type: Number, default: 0 },
  },
});

export const DailyStatModel: Model<DailyStatDoc> =
  (models.DailyStat as Model<DailyStatDoc>) || model<DailyStatDoc>("DailyStat", DailyStatSchema);
