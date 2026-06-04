import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function SignIn() {
  const router = useRouter();
  const { error, callbackUrl } = router.query;
  const redirectTo = typeof callbackUrl === "string" && callbackUrl ? callbackUrl : "/admin";

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <Head>
        <title>Sign In - Product Store</title>
      </Head>
      <div
        className="card p-5 shadow-lg border-0"
        style={{ backgroundColor: "var(--ctp-surface0)", maxWidth: "400px", width: "100%" }}
      >
        <h2 className="text-center mb-4 fw-bold">Login to Store</h2>

        {error && (
          <div
            className="alert alert-danger py-2 text-center mb-4"
            style={{ fontSize: "0.9rem" }}
          >
            <strong>Error:</strong> {error}
            <p className="mb-0 mt-1 small">Please check your terminal logs for more details.</p>
          </div>
        )}

        <div className="d-grid gap-3">
          <button
            onClick={() => signIn("google", { callbackUrl: redirectTo })}
            className="btn btn-outline-light py-3 d-flex align-items-center justify-content-center"
          >
            <img
              src="https://authjs.dev/img/providers/google.svg"
              width="20"
              className="me-2"
              alt=""
            />
            Continue with Google
          </button>

          <button
            onClick={() => signIn("github", { callbackUrl: redirectTo })}
            className="btn btn-outline-light py-3 d-flex align-items-center justify-content-center"
          >
            <img
              src="https://authjs.dev/img/providers/github.svg"
              width="20"
              className="me-2"
              alt=""
            />
            Continue with GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
