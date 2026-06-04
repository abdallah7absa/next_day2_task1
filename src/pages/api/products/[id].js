import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import { revalidatePath } from "next/cache";

export default async function handler(req, res) {
  const {
    query: { id },
    method,
  } = req;

  await dbConnect();

  switch (method) {
    case "GET":
      try {
        const product = await Product.findById(id);
        if (!product) {
          return res.status(404).json({ success: false, message: "Product not found" });
        }
        res.status(200).json({ success: true, product });
      } catch (error) {
        res.status(400).json({ success: false, message: error.message });
      }
      break;

    case "PUT": {
      const session = await getServerSession(req, res, authOptions);
      if (!session) {
        return res.status(401).json({ success: false, message: "Unauthorized. Please log in." });
      }
      try {
        const product = await Product.findByIdAndUpdate(id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!product) {
          return res.status(404).json({ success: false, message: "Product not found" });
        }
        try { revalidatePath("/products"); revalidatePath(`/products/${id}`); } catch (e) {}
        res.status(200).json({ success: true, product });
      } catch (error) {
        res.status(400).json({ success: false, message: error.message });
      }
      break;
    }

    case "DELETE": {
      const session = await getServerSession(req, res, authOptions);
      if (!session) {
        return res.status(401).json({ success: false, message: "Unauthorized. Please log in." });
      }
      try {
        const result = await Product.deleteOne({ _id: id });
        if (result.deletedCount === 0) {
          return res.status(404).json({ success: false, message: "Product not found" });
        }
        try { revalidatePath("/products"); revalidatePath(`/products/${id}`); } catch (e) {}
        res.status(200).json({ success: true, data: {} });
      } catch (error) {
        res.status(400).json({ success: false, message: error.message });
      }
      break;
    }

    default:
      res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
