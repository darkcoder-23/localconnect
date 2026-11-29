"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Service = { name: string; description: string; image: string };

export default function CategoryResults({ services }: { services: Service[] }) {
  const category = useSearchParams().get("category");
  const slug = (service: Service) => service.name.toLowerCase().replace(" & ", " ").replaceAll(" ", "-");
  const visible = category ? services.filter(service => slug(service) === category) : services;
  return (
    <>
      {category && <Link href="/services" className="col-span-full text-blue-700 underline">View all categories</Link>}
      {visible.map(service => (
        <article key={service.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="relative aspect-[16/9]">
            <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6">
          <h3 className="text-lg font-bold">{service.name}</h3>
          <p className="mt-2 text-sm text-slate-600">{service.description}</p>
          {category ? <p className="mt-4 text-sm">Provider listings are coming soon.</p> :
            <Link className="mt-4 inline-block text-blue-700" href={`/services?category=${slug(service)}`}>Explore {service.name}</Link>}
          </div>
        </article>
      ))}
      {!visible.length && <p>No matching category.</p>}
    </>
  );
}
