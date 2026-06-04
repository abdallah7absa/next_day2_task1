import Link from "next/link";

const ProductCard = ({ product }) => {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="p-3 d-flex align-items-center justify-content-center" style={{ height: "220px", backgroundColor: "var(--ctp-surface1)", borderRadius: "12px 12px 0 0" }}>
        <img
          src={product.thumbnail}
          className="img-fluid"
          alt={product.title}
          style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{product.title}</h5>
        <p className="card-text text-muted" style={{ fontSize: "0.85rem" }}>
          {product.category.toUpperCase()}
        </p>
        <p className="card-text flex-grow-1 text-truncate-3" style={{ fontSize: "0.95rem" }}>
          {product.description}
        </p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="fw-bold fs-5 text-white">${product.price}</span>
          <Link href={`/products/${product._id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
