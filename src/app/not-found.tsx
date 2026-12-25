import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="font-display font-bold text-5xl mt-3">This page could not be found</h1>
      <p className="muted mt-4 max-w-xl mx-auto">The guide may have moved, or the address has a typo. Search for the problem you are solving, or start from a category.</p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link className="btn" href="/search/">Search guides</Link>
        <Link className="btn btn-ghost" href="/how-to/">Browse how-to guides</Link>
        <Link className="btn btn-ghost" href="/troubleshooting/">Troubleshooting wizard</Link>
      </div>
    </div>
  );
}
