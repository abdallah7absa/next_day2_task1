import Link from "next/link";
import Head from "next/head";

export default function Custom404() {
  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <Head>
        <title>404 - Page Not Found</title>
      </Head>
      <div className="text-center">
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <h2 className="mb-4">Oops! Page Not Found</h2>
        <p className="lead mb-5 text-muted">
          The page you are looking for might have been removed or is temporarily unavailable.
        </p>
        <Link href="/" className="btn btn-primary btn-lg px-5">
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
