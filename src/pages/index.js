import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-light">
      <Head>
        <title>Product Store - Welcome</title>
        <meta name="description" content="Welcome to the best product store" />
      </Head>

      {/* Hero Section */}
      <div className="bg-dark text-white py-5 mb-5">
        <div className="container py-5 text-center">
          <h1 className="display-2 fw-bold mb-3">Welcome to Product<span className="text-primary">Store</span></h1>
          <p className="lead mb-4 fs-4 text-white-50">
            Find the best deals on beauty, electronics, and fashion.
          </p>
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <Link href="/products" className="btn btn-primary btn-lg px-5 py-3 fw-bold">
              Shop Now
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container py-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="text-primary mb-3">
                <i className="bi bi-truck fs-1"></i>
              </div>
              <h3>Free Shipping</h3>
              <p className="text-muted">On all orders over $100. We deliver worldwide.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="text-primary mb-3">
                <i className="bi bi-shield-check fs-1"></i>
              </div>
              <h3>Secure Checkout</h3>
              <p className="text-muted">100% protected payments with top-tier encryption.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="text-primary mb-3">
                <i className="bi bi-arrow-repeat fs-1"></i>
              </div>
              <h3>Easy Returns</h3>
              <p className="text-muted">30-day money-back guarantee on all products.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
