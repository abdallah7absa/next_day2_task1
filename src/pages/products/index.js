import ProductList from "@/components/ProductList";
import Head from "next/head";
import Link from "next/link";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";

export default function ProductsPage({ products }) {
  return (
    <div className="container py-5">
      <Head>
        <title>All Products - Product Store</title>
        <meta name="description" content="Browse our collection of products" />
      </Head>

      <h1 className="text-center mb-5 display-4 fw-bold text-primary">Our Collection</h1>

      {products && products.length > 0 ? (
        <ProductList products={products} />
      ) : (
        <div className="text-center py-5">
          <p className="lead text-muted mb-4">No products found in the database.</p>
          <Link href="/admin" className="btn btn-primary">
            Go to Dashboard to Add Products
          </Link>
        </div>
      )}
    </div>
  );
}

export async function getServerSideProps() {
  try {
    await dbConnect();
    const products = await Product.find({}).sort({ createdAt: -1 }).lean();

    return {
      props: {
        products: JSON.parse(JSON.stringify(products)),
      },
    };
  } catch (error) {
    console.error("Error fetching products from DB:", error);
    return {
      props: {
        products: [],
      },
    };
  }
}
