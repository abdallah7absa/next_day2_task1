import ProductDetails from "@/components/ProductDetails";
import Head from "next/head";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";

export default function ProductPage({ product }) {
  if (!product) return null;

  return (
    <>
      <Head>
        <title>{product.title} - Product Store</title>
        <meta name="description" content={product.description} />
      </Head>
      <ProductDetails product={product} />
    </>
  );
}

export async function getStaticPaths() {
  await dbConnect();
  const products = await Product.find({}, { _id: 1 }).lean();

  const paths = products.map((product) => ({
    params: { id: product._id.toString() },
  }));

  return { paths, fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  try {
    await dbConnect();
    const product = await Product.findById(params.id).lean();

    if (!product) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        product: JSON.parse(JSON.stringify(product)),
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
}
