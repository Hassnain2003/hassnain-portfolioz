import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function Missing() {
  return (
    <article className="shell article">
      <small>404</small>
      <h1>Page not found</h1>
      <p>This link may have moved.</p>
      <Link className="btn primary" href="/">
        Back to portfolio
      </Link>
    </article>
  );
}
