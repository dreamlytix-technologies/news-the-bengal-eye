import { Schema, model, models, type Model, type Types } from "mongoose";

export interface CategoryDoc {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  color: string;
  bgColor: string;
  description: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<CategoryDoc>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    color: { type: String, default: "#C41E3A" },
    bgColor: { type: String, default: "#FEF2F2" },
    description: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const CategoryModel: Model<CategoryDoc> =
  (models.Category as Model<CategoryDoc>) || model<CategoryDoc>("Category", CategorySchema);
