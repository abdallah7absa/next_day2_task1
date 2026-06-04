import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title for this product."],
      maxlength: [60, "Title cannot be more than 60 characters"],
    },
    description: {
      type: String,
      required: [true, "Please provide a description."],
    },
    price: {
      type: Number,
      required: [true, "Please provide a price."],
    },
    category: {
      type: String,
      required: [true, "Please provide a category."],
    },
    thumbnail: {
      type: String,
      required: [true, "Please provide an image URL."],
    },
    rating: {
      type: Number,
      default: 0,
    },
    brand: {
      type: String,
    },
    discountPercentage: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
