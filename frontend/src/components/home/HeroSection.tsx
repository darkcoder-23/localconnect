import Image from "next/image";
import SearchWidget from "./SearchWidget";


const photoColumns = [["cooking", "hero-grid-3", "property"], ["hero-grid-2", "cleaning", "hero-grid-4"]];

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-home-blue">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
        <div className="py-12 sm:py-16 lg:py-20">
          <h1 className="max-w-2xl text-5xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Find trusted professionals <span className="text-home-lime">near you.</span>
          </h1>
          <p className="mb-7 mt-5 max-w-lg text-base leading-7 text-slate-200">
            Find home service providers and local brokers in your area and contact them directly.
          </p>
          <SearchWidget />
        </div>
        <div aria-hidden="true" className="relative hidden self-stretch overflow-hidden lg:block">
          <div className="absolute inset-0 grid grid-cols-2 items-start gap-4">
            {photoColumns.map((photos, column) => (
              <div key={column} className="hero-photo-track">
                {[...photos, ...photos].map((photo, index) => (
                  <div key={index} className="pb-4">
                    <Image
                      src={`/images/hero/${photo}.jpg`}
                      alt=""
                      width={240}
                      height={240}
                      sizes="(min-width: 1240px) 220px, 18vw"
                      className={`aspect-square w-full object-cover ${(index + column) % 3 === 1 ? "rounded-full" : "rounded-3xl"}`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
