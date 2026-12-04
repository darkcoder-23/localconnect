import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-home-blue">
      <Header home />
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
        <div className="w-full max-w-[400px]">{children}</div>
      </main>
      <p className="px-4 pb-5 text-center text-xs text-blue-100">
        Demo authentication only. Do not enter a real password.
      </p>
      <Footer />
    </div>
  );
}
