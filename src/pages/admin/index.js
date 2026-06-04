import { useState } from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Head from "next/head";
import { useRouter } from "next/router";

const emptyForm = { title: "", description: "", price: "", category: "", thumbnail: "" };

export default function AdminDashboard({ products: initialProducts }) {
  const [products, setProducts] = useState(initialProducts);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        title: product.title,
        description: product.description,
        price: product.price,
        category: product.category,
        thumbnail: product.thumbnail,
      });
    } else {
      setEditingProduct(null);
      setFormData(emptyForm);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setFormData(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } else {
      const err = await res.json().catch(() => ({}));
      alert("Error deleting product: " + (err.message || "Unknown error"));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const method = editingProduct ? "PUT" : "POST";
    const url = editingProduct ? `/api/products/${editingProduct._id}` : "/api/products";
    const payload = { ...formData, price: Number(formData.price) };

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        if (editingProduct) {
          setProducts((prev) => prev.map((p) => (p._id === data.product._id ? data.product : p)));
        } else {
          setProducts((prev) => [data.product, ...prev]);
        }
        handleCloseModal();
      } else {
        const err = await res.json().catch(() => ({}));
        alert("Error saving product: " + (err.message || "Unknown error"));
      }
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSeed = async () => {
    if (!confirm("This will seed the database with sample products. Continue?")) return;
    const res = await fetch("/api/products/seed", { method: "POST" });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      alert(data.message || "Database seeded successfully!");
      router.replace(router.asPath);
    } else {
      alert("Error seeding: " + (data.message || "Unknown error"));
    }
  };

  return (
    <div className="container py-5">
      <Head>
        <title>Admin Dashboard - Product Store</title>
      </Head>

      <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap gap-3">
        <div>
          <h1 className="fw-bold mb-0">Manage Products</h1>
          <p className="text-muted mb-0">
            {products.length} product{products.length !== 1 ? "s" : ""} in store
          </p>
        </div>
        <div>
          {products.length === 0 && (
            <button className="btn btn-outline-warning me-2" onClick={handleSeed}>
              Seed Sample Data
            </button>
          )}
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            + Add New Product
          </button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-5">
          <p className="lead text-muted">No products yet. Add your first product!</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      width="50"
                      height="50"
                      className="rounded object-fit-cover"
                      style={{ backgroundColor: "var(--ctp-surface1)" }}
                    />
                  </td>
                  <td>{product.title}</td>
                  <td>
                    <span className="badge bg-secondary">{product.category}</span>
                  </td>
                  <td className="fw-bold">${product.price}</td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-info me-2"
                      onClick={() => handleOpenModal(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark text-white border-secondary">
              <div className="modal-header border-secondary">
                <h5 className="modal-title">
                  {editingProduct ? "Edit Product" : "Add Product"}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={handleCloseModal}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control bg-secondary text-white border-0"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                      maxLength={60}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control bg-secondary text-white border-0"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      required
                      rows={3}
                    />
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        className="form-control bg-secondary text-white border-0"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Category</label>
                      <input
                        type="text"
                        className="form-control bg-secondary text-white border-0"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input
                      type="url"
                      className="form-control bg-secondary text-white border-0"
                      value={formData.thumbnail}
                      onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                      required
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="modal-footer border-secondary">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCloseModal}
                    disabled={submitting}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? "Saving..." : editingProduct ? "Update" : "Save"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session) {
    return {
      redirect: {
        destination: "/auth/signin?callbackUrl=%2Fadmin",
        permanent: false,
      },
    };
  }

  await dbConnect();
  const products = await Product.find({}).sort({ createdAt: -1 }).lean();

  return {
    props: {
      products: JSON.parse(JSON.stringify(products)),
    },
  };
}
