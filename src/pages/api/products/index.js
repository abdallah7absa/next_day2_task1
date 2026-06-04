import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import { revalidatePath } from "next/cache";

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  switch (method) {
    case "GET":
      try {
        const products = await Product.find({}).sort({ createdAt: -1 });
        res.status(200).json({ success: true, products });
      } catch (error) {
        res.status(400).json({ success: false, message: error.message });
      }
      break;

    case "POST": {
      const session = await getServerSession(req, res, authOptions);
      if (!session) {
        return res.status(401).json({ success: false, message: "Unauthorized. Please log in." });
      }
      try {
        const product = await Product.create(req.body);
        try { revalidatePath("/products"); } catch (e) {}
        res.status(201).json({ success: true, product });
      } catch (error) {
        res.status(400).json({ success: false, message: error.message });
      }
      break;
    }

    default:
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
