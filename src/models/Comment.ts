import { Schema, model, models, type Model, type Types } from "mongoose";

export interface CommentDoc {
  _id: Types.ObjectId;
  article: Types.ObjectId;
  name: string;
  email: string;
  content: string;
  status: "pending" | "approved" | "spam";
  reply: string;
  repliedBy: string;
  ip: string;
  createdAt: Date;
  updatedAt: Date;
}

const CommentSchema = new Schema<CommentDoc>(
  {
    article: { type: Schema.Types.ObjectId, ref: "Article", required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, default: "", trim: true, lowercase: true, maxlength: 120 },
    content: { type: String, required: true, trim: true, maxlength: 2000 },
    status: { type: String, enum: ["pending", "approved", "spam"], default: "pending", index: true },
    reply: { type: String, default: "" },
    repliedBy: { type: String, default: "" },
    ip: { type: String, default: "" },
  },
  { timestamps: true },
);

export const CommentModel: Model<CommentDoc> =
  (models.Comment as Model<CommentDoc>) || model<CommentDoc>("Comment", CommentSchema);
