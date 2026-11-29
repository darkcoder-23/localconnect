import Link from "next/link";
import { ArrowUpRight, CookingPot, Droplets, Hammer, HardHat, Sparkles, Zap } from "lucide-react";

const services = [
  { name: "Cook", slug: "cook", icon: CookingPot, description: "Find help preparing meals in your kitchen, from daily cooking to part-time visits." },
  { name: "Home & Kitchen Cleaning", slug: "home-kitchen-cleaning", icon: Sparkles, description: "Explore help with everyday housekeeping or a deeper clean before moving in." },
  { name: "Washroom Cleaning", slug: "washroom-cleaning", icon: Droplets, description: "Find help cleaning bathroom tiles, sinks, showers, and fixtures." },
  { name: "Electrician", slug: "electrician", icon: Zap, description: "Find a professional for lighting, electrical repairs, and installations." },
  { name: "Carpenter", slug: "carpenter", icon: Hammer, description: "Get help with furniture repairs, cabinet fittings, and woodwork around the home." },
  { name: "Rent a Labour", slug: "rent-a-labour", icon: HardHat, description: "Explore hourly or daily help for moving, lifting, and household tasks." },
];

export default function PopularServices() {
  return (
    <section aria-labelledby="popular-services" className="bg-slate-100">
      <div className="mx-auto grid max-w-[1240px] items-start gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-14">
        <div>
          <h2 id="popular-services" className="max-w-md text-4xl font-bold tracking-tight text-[#142B4A] lg:text-6xl">Popular Home Services</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-600">From daily cooking to household repairs, choose a service to explore help in your area.</p>
          <Link href="/services" className="mt-7 inline-flex rounded-full border border-blue-700 bg-white px-6 py-3 font-semibold text-blue-800 hover:bg-blue-50">See all services</Link>
        </div>
        <ul aria-label="Popular service categories" tabIndex={0} className="grid h-[32rem] min-w-0 auto-rows-[calc((100%_-_2rem)/3)] snap-y snap-proximity gap-4 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-blue-700">
          {services.map(({ name, slug, icon: Icon, description }) => (
            <li key={slug} className="snap-start">
              <Link href={`/services?category=${slug}`} className="group flex h-full items-start gap-3 rounded-3xl bg-white p-4 transition-colors hover:bg-home-lime focus-visible:bg-home-lime focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-blue-700 sm:gap-5 sm:p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-blue-200 text-blue-700 group-hover:border-home-blue group-focus-visible:border-home-blue"><Icon aria-hidden="true" size={21} /></span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#142B4A] group-hover:text-home-blue group-focus-visible:text-home-blue sm:text-2xl">{name}</h3>
                  <p className="mt-2 text-sm leading-5 text-slate-600 group-hover:text-home-blue group-focus-visible:text-home-blue sm:text-base sm:leading-6">{description}</p>
                </div>
                <ArrowUpRight aria-hidden="true" size={19} className="size-8 shrink-0 rounded-full p-1.5 text-blue-700 transition-colors group-hover:bg-home-blue group-hover:text-white group-focus-visible:bg-home-blue group-focus-visible:text-white" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
