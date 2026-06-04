import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import { revalidatePath } from "next/cache";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session) {
    return res.status(401).json({ message: "Unauthorized. Please log in." });
  }

  try {
    await dbConnect();

    const count = await Product.countDocuments();
    if (count > 0) {
      return res.status(200).json({ message: "Database already seeded" });
    }

    const response = await fetch("https://dummyjson.com/products?limit=100");
    const data = await response.json();

    const productsToSeed = data.products.map((p) => ({
      title: p.title,
      description: p.description,
      price: p.price,
      category: p.category,
      thumbnail: p.thumbnail,
      rating: p.rating,
      brand: p.brand,
      discountPercentage: p.discountPercentage,
    }));

    await Product.insertMany(productsToSeed);
    try { revalidatePath("/products"); } catch (e) {}

    res.status(200).json({ message: "Database seeded successfully", count: productsToSeed.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
