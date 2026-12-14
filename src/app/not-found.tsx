import Link from "next/link";
import { PageFlow } from "@/components/page-flow";

export default function NotFound() {
  return (
    <PageFlow>
      <section className="mx-auto flex min-h-[calc(100svh-var(--header-height))] max-w-xl flex-col items-center justify-center px-4 sm:px-6 py-32 text-center">
        <p className="text-brand-red text-7xl font-semibold tracking-tight">404</p>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-3 text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center btn-primary rounded-lg px-6 text-sm font-medium"
        >
          Back to home
        </Link>
      </section>
    </PageFlow>
  );
}
