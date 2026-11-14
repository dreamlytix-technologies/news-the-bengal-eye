import { Schema, model, models, type Model, type Types } from "mongoose";

export interface ArticleDoc {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: Types.ObjectId;
  author: string;
  authorAvatar: string;
  authorBio: string;
  createdBy: Types.ObjectId | null;
  tags: string[];
  status: "draft" | "published" | "scheduled";
  scheduledAt: Date | null;
  publishedAt: Date | null;
  isFeatured: boolean;
  isBreaking: boolean;
  views: number;
  metaTitle: string;
  metaDescription: string;
  createdAt: Date;
  updatedAt: Date;
}

const ArticleSchema = new Schema<ArticleDoc>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    excerpt: { type: String, default: "", maxlength: 500 },
    content: { type: String, default: "" },
    image: { type: String, default: "" },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    author: { type: String, default: "" },
    authorAvatar: { type: String, default: "" },
    authorBio: { type: String, default: "" },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
    tags: { type: [String], default: [] },
    status: { type: String, enum: ["draft", "published", "scheduled"], default: "draft", index: true },
    scheduledAt: { type: Date, default: null },
    publishedAt: { type: Date, default: null, index: true },
    isFeatured: { type: Boolean, default: false },
    isBreaking: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
  },
  { timestamps: true },
);

ArticleSchema.index({ status: 1, publishedAt: -1 });
ArticleSchema.index({ category: 1, publishedAt: -1 });

export const ArticleModel: Model<ArticleDoc> =
  (models.Article as Model<ArticleDoc>) || model<ArticleDoc>("Article", ArticleSchema);
