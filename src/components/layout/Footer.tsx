import Link from "next/link";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Properties", href: "/properties" },
  { label: "Contact", href: "/contact" },
  { label: "Ask a Question", href: "/ask" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="font-heading text-xl font-semibold">
              DanO CRE
            </Link>
            <p className="mt-4 font-body text-sm text-gray-400">
              Professional commercial real estate brokerage services.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 font-body text-sm text-gray-400">
              <li>
                <a
                  href="mailto:info@danocre.com"
                  className="hover:text-white transition-colors"
                >
                  info@danocre.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+15035551234"
                  className="hover:text-white transition-colors"
                >
                  (503) 555-1234
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <p className="font-body text-sm text-gray-400">
            &copy; {currentYear} DanO CRE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
