
import Image from "next/image";
import Link from "next/link";
import BrandLogo from "@/components/shared/BrandLogo";
import FeatureIcon, {
  type FeatureIconName,
} from "@/components/marketing/FeatureIcon";
import StoreBadges from "@/components/marketing/StoreBadges";
import Reveal from "@/components/shared/Reveal";
import { colors } from "@/config/colors";

const features: {
  icon: FeatureIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "learning",
    title: "Learning Resources",
    description:
      "Find university learning materials, course notes, and study resources to support your coursework.",
  },
  {
    icon: "tutors",
    title: "Find Tutors",
    description:
      "Discover Ethiopian tutors and connect with campus tutors for one-on-one academic support.",
  },
  {
    icon: "campus",
    title: "Campus Services",
    description:
      "Discover campus locations, services, and useful information around your university.",
  },
  {
    icon: "opportunities",
    title: "Opportunities",
    description:
      "Explore scholarships, internships, campus events, and opportunities for Ethiopian university students.",
  },
  {
    icon: "community",
    title: "Student Community",
    description:
      "Connect with Ethiopian students and share advice, updates, and useful information with your campus community.",
  },
  {
    icon: "lost-found",
    title: "Lost & Found",
    description:
      "Post or search for lost and found items on campus to help reunite students with their belongings.",
  },
  {
    icon: "marketplace",
    title: "Marketplace",
    description:
      "Buy and sell campus items, from textbooks to everyday essentials, in a student marketplace for Ethiopian universities.",
  },
];

export default function Home() {
  return (
   <main
  className="min-h-screen animate-page-enter"
      style={{ backgroundColor: colors.white, color: colors.black }}
    >
      <nav
        className="flex items-center justify-between px-6 py-5 md:px-16"
        style={{ backgroundColor: colors.white }}
      >
        <BrandLogo />

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="hover:text-gray-500">Home</a>
          <a href="#features" className="hover:text-gray-500">Features</a>
          <Link href="/about" className="hover:text-gray-500">About</Link>
          <a href="#contact" className="hover:text-gray-500">Contact</a>
        </div>

        <a
          href="#features"
          style={{ backgroundColor: colors.black, color: colors.white }}
          className="rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-gray-800"
        >
          Get Started
        </a>
      </nav>

      <section
        id="home"
        className="relative isolate flex min-h-[450px] items-center overflow-hidden px-6 py-16 md:px-16 md:py-20"
      >
        <Image
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85"
          alt="University students studying together on campus"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(90deg, ${colors.overlay.start}, ${colors.overlay.end})`,
          }}
        />
        <div
          className="relative z-10 max-w-2xl"
          style={{ color: colors.white }}
        >
          <h1 className="animate-fade-up text-4xl font-extrabold leading-tight md:text-6xl">
            Everything a student needs, all in one place.
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-8"
            style={{ color: colors.gray[200], animationDelay: "100ms" }}
          >
            TemariCom helps Ethiopian university students find campus tutors,
            access learning materials, explore opportunities, connect with
            fellow students, and buy or sell items in the student marketplace.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "200ms" }}
          >
            <a
              href="#features"
              style={{ backgroundColor: colors.white, color: colors.black }}
              className="inline-flex h-[56px] items-center justify-center rounded-full px-7 font-bold transition hover:bg-gray-200"
            >
              Explore Features
            </a>

            <StoreBadges />
          </div>
        </div>
      </section>

      <section id="features" className="px-6 py-24 md:px-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-widest text-gray-500">
            What We Offer
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Everything you need for campus life
          </h2>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal
              key={feature.title}
              delay={(index % 3) * 80}
              className="h-full"
            >
              <article className="h-full rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
                <FeatureIcon name={feature.icon} />

                <h3 className="mt-5 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

    
<footer className="bg-slate-100 px-6 py-10 md:px-12 lg:px-16">
  <div className="mx-auto max-w-7xl">

    {/* Four horizontal footer sections */}
    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

      {/* Logo */}
      <div>
        <BrandLogo className="text-xl" />
        <p className="mt-5 max-w-xs text-sm leading-6 text-gray-600">
          Connecting students with university resources, opportunities,
          and their campus community.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-bold text-sky-900">Quick Links</h2>
        <ul className="mt-4 space-y-2 text-sm text-gray-600">
          <li><a href="#home" className="hover:text-sky-800">Home</a></li>
          <li><a href="#features" className="hover:text-sky-800">Features</a></li>
          <li><Link href="/about" className="hover:text-sky-800">About Us</Link></li>
          <li><a href="#contact" className="hover:text-sky-800">Contact</a></li>
        </ul>
      </div>

      {/* Support */}
      <div>
        <h2 className="text-lg font-bold text-sky-900">Support</h2>
        <ul className="mt-4 space-y-2 text-sm text-gray-600">
          <li>
            <Link href="/privacy" className="hover:text-sky-800">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/terms" className="hover:text-sky-800">
              Terms & Conditions
            </Link>
          </li>
          <li>
            <a href="mailto:contact@temaricom.tech" className="hover:text-sky-800">
              Contact Support
            </a>
          </li>
        </ul>
      </div>

      {/* Contact Us */}
      <div id="contact">
        <h2 className="text-lg font-bold text-sky-900">Contact Us</h2>
        <p className="mt-4 text-sm leading-6 text-gray-600">
          Questions or feedback? Get in touch with the TemariCom team.
        </p>
        <a
          href="mailto:contact@temaricom.tech"
          className="mt-2 inline-block text-sm font-semibold text-sky-800 hover:underline"
        >
          contact@temaricom.tech
        </a>
      </div>

    </div>

    {/* Bottom footer */}
    <div className="mt-10 border-t border-slate-300 pt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <p className="text-sm text-gray-500">
        © 2026 TemariCom. All rights reserved.
      </p>

      <div className="flex flex-col items-start gap-2 sm:items-end text-sm">
        <Link href="/privacy" className="text-gray-600 hover:text-sky-800">
          Privacy Policy
        </Link>
        <Link href="/terms" className="text-gray-600 hover:text-sky-800">
          Terms & Conditions
        </Link>
      </div>
    </div>

  </div>
</footer>

</main>
  );
}

