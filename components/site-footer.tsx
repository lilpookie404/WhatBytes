import Link from "next/link";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <path d="M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.3-1.3 1.4-1.3h1.5V5.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v2.8h2.5V21h3Z" />
    ),
  },
  {
    name: "Twitter",
    href: "https://x.com/",
    icon: (
      <path d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8c0 .3 0 .7.1 1A12 12 0 0 1 3.1 3.7a4.2 4.2 0 0 0 1.3 5.6A4.2 4.2 0 0 1 2.5 8v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 1.7 17a11.9 11.9 0 0 0 18.3-10A8.5 8.5 0 0 0 22 5.9Z" />
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.7" cy="6.7" r=".8" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#062b5e] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-9 sm:grid-cols-3 sm:px-6 lg:px-8">
        <section>
          <h2 className="text-lg font-semibold">Filters</h2>
          <nav aria-label="Shop filters" className="mt-4 flex gap-5 text-sm">
            <Link
              href="/"
              className="text-blue-100 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              All
            </Link>
            <Link
              href="/?category=Electronics"
              className="text-blue-100 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Electronics
            </Link>
          </nav>
        </section>

        <section>
          <h2 className="text-lg font-semibold">About Us</h2>
          <p className="mt-4 max-w-xs text-sm leading-6 text-blue-100">
            Considered essentials for work, home, and everyday life.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Follow Us</h2>
          <nav aria-label="Social media" className="mt-4 flex gap-3">
            {socialLinks.map(({ name, href, icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="grid size-10 place-items-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill={name === "Instagram" ? "none" : "currentColor"}
                  stroke={name === "Instagram" ? "currentColor" : "none"}
                  strokeWidth="2"
                >
                  {icon}
                </svg>
              </a>
            ))}
          </nav>
        </section>

        <p className="border-t border-white/15 pt-5 text-sm text-blue-100 sm:col-span-3">
          © Whatbytes. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
