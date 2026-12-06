import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/shared/BrandLogo";

export const metadata: Metadata = {
  title: "About TemariCom",
  description:
    "Learn how TemariCom helps make university life simpler and more connected.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <BrandLogo />
        <Link
          href="/"
          className="text-sm font-medium text-gray-600 transition hover:text-black"
        >
          Back to Home
        </Link>
      </nav>

      <section className="bg-slate-50 px-6 py-24 md:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="animate-fade-up font-bold uppercase tracking-widest text-sky-800">
            About TemariCom
          </p>
          <h1
            className="animate-fade-up mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Making university life simpler and more connected.
          </h1>
          <p
            className="animate-fade-up mt-8 max-w-3xl text-lg leading-8 text-gray-600"
            style={{ animationDelay: "160ms" }}
          >
            University life should be about learning, growing, and discovering
            opportunities. TemariCom brings students, information, and campus
            services closer together through one accessible platform.
          </p>
          <Link
            href="/#features"
            className="animate-fade-up mt-8 inline-flex rounded-full bg-sky-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-sky-900"
            style={{ animationDelay: "220ms" }}
          >
            Explore Features
          </Link>
        </div>
      </section>
    </main>
  );
}
