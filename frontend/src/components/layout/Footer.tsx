import BrandLogo from "./BrandLogo";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const groups = [
  {
    title: "Explore LocalConnect",
    links: [
      ["How it works", "/#how-it-works"],
      ["Browse home services", "/services"],
      ["Find property brokers", "/find-brokers"],
    ],
  },
  {
    title: "Home services",
    links: [
      ["Cooking", "/services?category=cook"],
      ["Home & kitchen cleaning", "/services?category=home-kitchen-cleaning"],
      ["Plumbing", "/services?category=plumbing"],
      ["Electrical work", "/services?category=electrician"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-12 bg-[#0c133b] text-white">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.65fr_1fr_1fr_1.15fr] lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <BrandLogo />
          <p className="mt-4 max-w-xs text-base leading-6 text-blue-100">
            Find local home service professionals and property brokers in your area.
          </p>
          <div className="mt-5 flex items-center gap-2 text-white [&>svg]:size-10 [&>svg]:rounded-full [&>svg]:bg-white/10 [&>svg]:p-2.5">
            <svg role="img" aria-label="Instagram" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <svg role="img" aria-label="Facebook" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.25.2 2.25.2v2.47H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
            </svg>
            <svg role="img" aria-label="YouTube" width="24" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M22.5 7.2a3 3 0 0 0-2.1-2.1C18.5 4.6 12 4.6 12 4.6s-6.5 0-8.4.5a3 3 0 0 0-2.1 2.1C1 9 1 12 1 12s0 3 .5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5a3 3 0 0 0 2.1-2.1c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8ZM10 15.4V8.6l6 3.4-6 3.4Z" />
            </svg>
          </div>
          <p className="mt-2 text-sm text-blue-100">Demo handle: @localconnect_demo</p>
        </div>
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="font-semibold">{title}</h2>
            <ul className="mt-3">
              {links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-2 text-sm text-blue-100 underline-offset-4 hover:text-home-lime hover:underline focus-visible:outline-home-lime">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="font-semibold">Contact (demo)</h2>
          <address className="mt-4 space-y-2 text-sm leading-6 text-blue-100 not-italic">
            <p className="flex items-start gap-3"><Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-home-lime" /><span>+91 XXXXX XXXXX</span></p>
            <p className="flex items-start gap-3"><Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-home-lime" /><span>hello@localconnect.example</span></p>
            <p className="flex items-start gap-3"><MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-home-lime" /><span>12 Example Lane, Demo City, India</span></p>
          </address>

        </section>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-sm text-blue-100 lg:px-8">
          <span>&copy; 2026 LocalConnect. All rights reserved.</span>
          <Link href="/privacy" className="underline underline-offset-4 hover:text-home-lime">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
