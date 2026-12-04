import BrandLogo from "./BrandLogo";
import Link from "next/link";
import { Menu } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Home Services", href: "/services" },
  { label: "Find Brokers", href: "/find-brokers" },
];

export default function Header({ home = false }: { home?: boolean }) {
  return (
    <header className={`sticky top-0 z-50 ${home ? "bg-home-blue text-white" : "border-b border-slate-200 bg-white/95 backdrop-blur"}`}>
      <div className="mx-auto flex h-16 md:h-20 max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <BrandLogo lightSurface={!home} />

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition ${home ? "text-white hover:text-home-lime" : "text-slate-600 hover:text-blue-600"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/login"
          className={`hidden rounded-full border px-5 py-2 text-sm font-semibold transition md:inline-flex ${home ? "border-home-lime text-home-lime hover:bg-home-lime hover:text-home-blue" : "border-home-blue text-home-blue hover:bg-home-blue hover:text-white"}`}
        >
          Sign In
        </Link>

        <details className="relative md:hidden">
          <summary aria-label="Navigation menu" className={`flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border ${home ? "border-white/60 text-white" : "border-slate-200 text-[#142B4A]"}`}>
            <Menu size={21} />
          </summary>
          <div className="absolute right-0 top-12 flex w-64 flex-col gap-1 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/login"
              className={`mt-1 rounded-full border px-3 py-3 text-center text-sm font-semibold ${home ? "border-home-lime text-home-lime hover:bg-home-lime hover:text-home-blue" : "border-home-blue text-home-blue hover:bg-home-blue hover:text-white"}`}
            >
              Sign In
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}

