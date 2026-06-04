import Link from "next/link";

const ProductDetails = ({ product }) => {
  if (!product) return null;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card border-0 shadow-lg overflow-hidden">
            <div className="row g-0">
              <div className="col-md-6 bg-light d-flex align-items-center justify-content-center p-4">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="img-fluid rounded shadow-sm"
                  style={{ maxHeight: "400px" }}
                />
              </div>
              <div className="col-md-6">
                <div className="card-body p-5">
                  <nav aria-label="breadcrumb" className="mb-4">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item">
                        <Link href="/">Home</Link>
                      </li>
                      <li className="breadcrumb-item active" aria-current="page">
                        {product.category}
                      </li>
                    </ol>
                  </nav>
                  
                  <h1 className="display-5 fw-bold mb-3">{product.title}</h1>
                  <p className="text-muted mb-4 lead">{product.description}</p>
                  
                  <div className="d-flex align-items-center mb-4">
                    <span className="badge bg-primary fs-6 me-2">{product.brand}</span>
                    <span className="badge bg-secondary fs-6">{product.category}</span>
                  </div>

                  <div className="d-flex align-items-center justify-content-between mb-5">
                    <div>
                      <span className="text-muted text-decoration-line-through me-2 fs-5">
                        ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
                      </span>
                      <span className="fs-2 fw-bold text-danger">${product.price}</span>
                    </div>
                    <div className="text-warning">
                      <span className="fs-4">★ {product.rating}</span>
                    </div>
                  </div>

                  <div className="d-grid gap-2">
                    <button className="btn btn-primary btn-lg px-5 py-3">Add to Cart</button>
                    <Link href="/products" className="btn btn-outline-secondary btn-lg">
                      Back to Products
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
