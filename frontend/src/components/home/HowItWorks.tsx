import Image from "next/image";
import Link from "next/link";

const steps = ["Choose a service", "Search your area", "Get in touch"];

export default function HowItWorks() {
  return (
    <section aria-labelledby="localconnect-intro" className="bg-slate-50 px-4 py-14 text-[#142B4A] sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1176px]">
        <header className="mx-auto mb-10 max-w-4xl text-center lg:mb-16">
          <p className="mb-4 font-semibold text-blue-700">Welcome to LocalConnect</p>
          <h2 id="localconnect-intro" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Find the people who help you move in and keep your home running.
          </h2>
        </header>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl">
            <Image src="/images/how-it-works.png" alt="A homeowner discussing a kitchen repair with a professional" fill sizes="(min-width: 1240px) 564px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h3 id="how-it-works" className="scroll-mt-24 text-3xl font-bold tracking-tight lg:text-4xl">How LocalConnect works</h3>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
              Choose a home service or look for a property broker. Search by city, locality, or PIN code, then contact a professional directly to discuss availability and pricing.
            </p>
            <ol className="my-8 grid grid-cols-3 gap-3">
              {steps.map((step, index) => (
                <li key={step}>
                  <span aria-hidden="true" className="block text-3xl font-bold text-blue-700 sm:text-4xl">0{index + 1}</span>
                  <span className="mt-2 block text-sm font-semibold">{step}</span>
                </li>
              ))}
            </ol>
            <Link href="/services" className="inline-flex rounded-full border border-blue-700 px-6 py-3 font-semibold text-blue-800 hover:bg-blue-50">
              Explore home services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
