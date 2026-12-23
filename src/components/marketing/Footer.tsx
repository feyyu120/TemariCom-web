// app/components/marketing/Footer.tsx
import Link from "next/link";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const supportLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Contact Support", href: "/support" },
];

export default function Footer() {
  return (
    <footer className="bg-[#f0f4f9]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:px-16">
        {/* Stacked (1 column) on mobile, 4 columns from md and up */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.svg" // change to your real logo path in /public
                alt="TemariCom logo"
                width={40}
                height={40}
              />
              <span className="text-lg font-bold text-black">TemariCom</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-gray-600">
              Connecting students with university resources, opportunities, and
              their campus community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold text-[#0b4a6f]">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-[#0b4a6f]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-base font-bold text-[#0b4a6f]">Support</h3>
            <ul className="mt-4 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-[#0b4a6f]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-base font-bold text-[#0b4a6f]">Contact Us</h3>
            <p className="mt-4 text-sm leading-6 text-gray-600">
              Questions or feedback? Get in touch with the TemariCom team.
            </p>
            <a
              href="mailto:contact@temaricom.tech"
              className="mt-3 inline-block text-sm font-semibold text-[#0b4a6f] hover:underline"
            >
              contact@temaricom.tech
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-gray-300 pt-6 text-sm text-gray-500">
          © {new Date().getFullYear()} TemariCom. All rights reserved.
        </div>
      </div>
    </footer>
  );
}