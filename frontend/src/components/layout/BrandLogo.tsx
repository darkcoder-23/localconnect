import Link from "next/link";

export default function BrandLogo({ lightSurface = false }: { lightSurface?: boolean }) {
  return (
    <Link href="/" aria-label="LocalConnect home" className={`inline-flex items-center gap-2 text-xl font-bold tracking-tight ${lightSurface ? "text-home-blue" : "text-white"}`}>
      <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-home-lime text-lg text-home-blue">L</span>
      <span>Local<span className={lightSurface ? undefined : "text-home-lime"}>Connect</span></span>
    </Link>
  );
}
