import mongoose, { Schema, type Document } from "mongoose";

export interface IMenuItem extends Document {
  name: string;
  description: string;
  ingredients: string[];
  price: number;
  category: string;
  calories: number;
  spiceLevel: number;
  allergens: string[];
  dietaryTags: string[];
  image: string;
  isAvailable: boolean;
  isSpecial: boolean;
}

const menuItemSchema = new Schema<IMenuItem>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    ingredients: [{ type: String }],
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    calories: { type: Number, default: 0 },
    spiceLevel: { type: Number, default: 0, min: 0, max: 3 },
    allergens: [{ type: String }],
    dietaryTags: [{ type: String }],
    image: { type: String, default: "" },
    isAvailable: { type: Boolean, default: true },
    isSpecial: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IMenuItem>("MenuItem", menuItemSchema);
