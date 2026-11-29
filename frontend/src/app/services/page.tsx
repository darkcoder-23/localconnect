import { Suspense } from "react";
import CategoryResults from "./CategoryResults";

import Header from "@/components/layout/Header";
import { CheckCircle2 } from "lucide-react";

const services = [
  { name: "Cook", description: "Daily, monthly and part-time cooking services", image: "/images/hero/cooking.jpg" },
  { name: "Home & Kitchen Cleaning", description: "Keep your home clean and organised", image: "/images/hero/cleaning.jpg" },
  { name: "Washroom Cleaning", description: "Professional bathroom cleaning", image: "/images/services/washroom.webp" },
  { name: "Plumbing", description: "Find local plumbing professionals", image: "/images/hero/hero-grid-1.jpg" },
  { name: "Electrician", description: "Electrical repair and installation", image: "/images/services/electrical.webp" },
  { name: "Carpenter", description: "Furniture repair and carpentry work", image: "/images/services/carpentry.webp" },
  { name: "Rent a Labour", description: "Find workers for daily or hourly work", image: "/images/hero/hero-grid-4.jpg" },
];

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F8FAFC]">
        <section className="bg-[#142B4A] px-5 py-16 text-white md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <p className="mb-4 text-sm font-semibold text-blue-200">
              LOCALCONNECT / HOME SERVICES
            </p>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
              Find the right professional for your home
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-blue-100">
              Discover local cooks, cleaners, electricians, plumbers and
              other home service professionals. Connect with them directly.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 py-14">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#142B4A]">
              Explore Home Services
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Choose a category to discover professionals in your area.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Suspense fallback={<p>Loading services?</p>}>
            <CategoryResults services={services} />
            </Suspense>

          </div>

          <p className="mt-8 flex items-center gap-2 text-xs text-slate-500">
            <CheckCircle2 size={15} className="text-teal-600" />
            Contact professionals directly. No booking payment required.
          </p>
        </section>
      </main>
    </>
  );
}