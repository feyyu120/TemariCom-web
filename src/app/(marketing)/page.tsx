
import Link from "next/link";
import BrandLogo from "@/components/shared/BrandLogo";
import FeatureIcon, {
  type FeatureIconName,
} from "@/components/marketing/FeatureIcon";
import StoreBadges from "@/components/marketing/StoreBadges";

const features: {
  icon: FeatureIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "learning",
    title: "Learning Resources",
    description:
      "Access learning materials, study updates, and useful academic resources in one place.",
  },
  {
    icon: "tutors",
    title: "Find Tutors",
    description:
      "Connect with fellow students and discover academic support when you need it.",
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
      "Explore scholarships, internships, events, and opportunities for students.",
  },
  {
    icon: "community",
    title: "Student Community",
    description:
      "Stay connected and share useful information with your university community.",
  },
  {
    icon: "lost-found",
    title: "Lost & Found",
    description:
      "Help students find lost belongings and share information about found items.",
  },
  {
    icon: "marketplace",
    title: "Marketplace",
    description:
      "Buy, sell, and exchange useful goods and services with your campus community.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <BrandLogo />

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="hover:text-gray-500">Home</a>
          <a href="#features" className="hover:text-gray-500">Features</a>
          <Link href="/about" className="hover:text-gray-500">About</Link>
          <a href="#contact" className="hover:text-gray-500">Contact</a>
        </div>

        <a
          href="#features"
          className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Get Started
        </a>
      </nav>

      <section
        id="home"
        className="relative flex min-h-[450px] items-center bg-cover bg-center px-6 py-16 md:px-16 md:py-20"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,0.92), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Everything a student needs, all in one place.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-200">
            Discover university resources, connect with students, find
            opportunities, and make your campus life easier with TemariCom.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#features"
              className="rounded-full bg-white px-7 py-4 font-bold text-black transition hover:bg-gray-200"
            >
              Explore Features
            </a>

            <Link
              href="/about"
              className="rounded-full border border-white px-7 py-4 font-bold text-white transition hover:bg-white hover:text-black"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="px-6 py-24 md:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-widest text-gray-500">
            What We Offer
          </p>

          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
            Everything you need for campus life
          </h2>

        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <FeatureIcon name={feature.icon} />

              <h3 className="mt-5 text-xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="max-w-2xl text-center md:text-left">
            <p className="font-bold uppercase tracking-widest text-sky-800">
              Mobile App
            </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Take TemariCom with you
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              The TemariCom app is coming soon to Android and iOS.
            </p>
          </div>
          <StoreBadges />
        </div>
      </section>

      <footer className="bg-slate-100 px-6 py-10 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <BrandLogo className="text-xl" />
              <p className="mt-5 max-w-xs text-sm leading-6 text-gray-600">
                Connecting students with university resources, opportunities,
                and their campus community.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-sky-900">Quick Links</h2>
              <ul className="mt-4 space-y-2 text-sm text-gray-600">
                <li><a href="#home" className="hover:text-sky-800">Home</a></li>
                <li><a href="#features" className="hover:text-sky-800">Features</a></li>
                <li><Link href="/about" className="hover:text-sky-800">About Us</Link></li>
                <li><a href="#contact" className="hover:text-sky-800">Contact</a></li>
              </ul>
            </div>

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
                  <a
                    href="mailto:contact@temaricom.tech"
                    className="hover:text-sky-800"
                  >
                    Contact Support
                  </a>
                </li>
              </ul>
            </div>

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

          <div className="mt-10 border-t border-slate-300 pt-6 text-sm text-gray-500">
            © 2026 TemariCom. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
