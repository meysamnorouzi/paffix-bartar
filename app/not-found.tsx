import Link from "next/link";
import type { CSSProperties } from "react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 data-reveal="zoom" className="text-6xl font-bold text-navy">۴۰۴</h1>
      <p data-reveal="up" style={{ "--d": "150ms" } as CSSProperties} className="mt-4 text-lg text-gray-600">صفحه مورد نظر یافت نشد.</p>
      <div data-reveal="up" style={{ "--d": "300ms" } as CSSProperties}>
      <Link
        href="/"
        className="btn-shine mt-8 inline-flex rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
      >
        بازگشت به خانه
      </Link>
      </div>
    </div>
  );
}
