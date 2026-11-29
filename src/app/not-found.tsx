import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="container flex min-h-[100svh] flex-col items-center justify-center text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">Page not found</h1>
      <p className="mt-4 text-lg text-muted">The page you’re looking for doesn’t exist or has moved.</p>
      <Link href="/" className="btn-primary mt-8 px-6 py-3">
        <ArrowLeft className="size-4" aria-hidden /> Back home
      </Link>
    </main>
  );
}
