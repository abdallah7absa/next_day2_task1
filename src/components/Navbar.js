import Link from "next/link";
import { useRouter } from "next/router";
import { useSession, signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const router = useRouter();
  const { data: session } = useSession();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ];

  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold">
          PRODUCT<span className="text-primary">STORE</span>
        </Link>
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.path}>
                <Link
                  href={link.path}
                  className={`nav-link px-3 ${
                    router.pathname === link.path || 
                    (link.path !== "/" && router.pathname.startsWith(link.path))
                      ? "active"
                      : ""
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            {session && (
              <li className="nav-item">
                <Link
                  href="/admin"
                  className={`nav-link px-3 ${router.pathname === "/admin" ? "active" : ""}`}
                >
                  Dashboard
                </Link>
              </li>
            )}
            {session ? (
              <li className="nav-item dropdown ms-lg-3">
                <div className="dropdown">
                  <button
                    className="nav-link dropdown-toggle d-flex align-items-center border-0 bg-transparent"
                    type="button"
                    id="navbarDropdown"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img
                      src={session.user.image}
                      alt={session.user.name}
                      className="rounded-circle me-2"
                      width="30"
                      height="30"
                    />
                    <span className="d-none d-lg-inline">{session.user.name}</span>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end shadow border-0" aria-labelledby="navbarDropdown" style={{ backgroundColor: "var(--ctp-surface0)" }}>
                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={() => signOut()}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </li>
            ) : (
              <li className="nav-item ms-lg-3">
                <button
                  className="btn btn-primary btn-sm px-4"
                  onClick={() => signIn()}
                >
                  Login
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
