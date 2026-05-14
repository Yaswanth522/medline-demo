import Link from "next/link";
import { MedlineLogo } from "@/components/MedlineLogo";

const company = [
  { label: "About", href: "https://www.medline.com/about-us/" },
  { label: "Contact Us", href: "https://www.medline.com/about-us/contact-us/" },
  { label: "Careers", href: "https://www.medline.com/about-us/careers/" },
  { label: "Newsroom", href: "https://newsroom.medline.com/" },
  { label: "Investor Relations", href: "https://ir.medline.com/" },
  { label: "Sustainability", href: "https://www.medline.com/about-us/sustainability/" },
];

const support = [
  { label: "Help & Tutorials", href: "https://www.medline.com/help/" },
  { label: "Technical Support", href: "https://www.medline.com/help/tech-support/" },
  { label: "Documents and Forms", href: "https://www.medline.com/help/documents-and-forms/" },
  { label: "Return Goods Policy", href: "https://www.medline.com/help/return-goods-policy/" },
  { label: "Accessibility", href: "https://www.medline.com/help/accessibility/" },
];

const consumer = [
  {
    label: "Medline at Home",
    href: "https://athome.medline.com/?utm_source=medline-footer-menu&utm_medium=referral&utm_campaign=MCOMVISIT",
  },
  {
    label: "Consumer Products",
    href: "https://www.medline.com/about-us/who-we-serve/consumer/",
  },
  {
    label: "Find a Retailer",
    href: "https://www.medline.com/about-us/who-we-serve/consumer/find-a-retailer/",
  },
];

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#344563] md:text-sm">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <button
              type="button"
              className="cursor-pointer border-0 bg-transparent p-0 text-left text-sm text-[#002d72] hover:text-[#0052cc] hover:underline"
            >
              {l.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-white pt-10">
      <div className="mx-auto max-w-[1456px] px-[7%] pb-8 md:pb-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <FooterCol title="Company" links={company} />
          <FooterCol title="Support" links={support} />
          <FooterCol title="Consumer" links={consumer} />
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#344563] md:text-sm">
              Connect
            </h3>
            <ul className="flex flex-wrap gap-4">
              <li>
                <button
                  type="button"
                  aria-label="Facebook"
                  className="inline-block cursor-pointer border-0 bg-transparent p-0 text-[#0052CC] outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0052CC]"
                >
                  <svg width="11" height="20" fill="none" aria-hidden>
                    <path
                      fill="#0052CC"
                      d="m10.01 11.25.555-3.62H7.092V5.282c0-.99.485-1.956 2.04-1.956h1.58V.245S9.279 0 7.909 0c-2.86 0-4.73 1.734-4.73 4.872V7.63H0v3.62h3.18V20h3.912v-8.75h2.918Z"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-label="Twitter"
                  className="inline-block cursor-pointer border-0 bg-transparent p-0 text-[#0052CC] outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0052CC]"
                >
                  <svg width="20" height="20" fill="none" aria-hidden>
                    <path
                      fill="#0052CC"
                      d="M11.64 8.464 18.923 0h-1.725l-6.323 7.35L5.824 0H0l7.636 11.114L0 19.99h1.726l6.676-7.761 5.334 7.76h5.824L11.64 8.465Zm-2.363 2.747-.773-1.106-6.157-8.806h2.65l4.969 7.107.774 1.106 6.458 9.238h-2.65l-5.27-7.538Z"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-label="LinkedIn"
                  className="inline-block cursor-pointer border-0 bg-transparent p-0 text-[#0052CC] outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0052CC]"
                >
                  <svg width="21" height="20" viewBox="0 0 21 19" fill="none" aria-hidden>
                    <path
                      fill="#0052CC"
                      d="M4.558 20H.41V6.647h4.147V20ZM2.482 4.826C1.156 4.826.081 3.728.081 2.402a2.401 2.401 0 0 1 4.803 0c0 1.326-1.076 2.424-2.402 2.424ZM20.077 20h-4.138v-6.5c0-1.549-.031-3.536-2.156-3.536-2.155 0-2.486 1.684-2.486 3.425V20H7.155V6.647h3.977V8.47h.058c.553-1.05 1.906-2.156 3.923-2.156 4.197 0 4.968 2.763 4.968 6.352V20h-.004Z"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-label="YouTube"
                  className="inline-block cursor-pointer border-0 bg-transparent p-0 text-[#0052CC] outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0052CC]"
                >
                  <svg width="29" height="20" fill="none" aria-hidden>
                    <path
                      fill="#0052CC"
                      d="M27.89 3.13A3.574 3.574 0 0 0 25.377.597C23.157 0 14.263 0 14.263 0S5.368 0 3.15.598A3.574 3.574 0 0 0 .635 3.13C.04 5.362.04 10.02.04 10.02s0 4.658.595 6.891c.327 1.232 1.29 2.162 2.515 2.49C5.368 20 14.263 20 14.263 20s8.894 0 11.113-.598c1.223-.33 2.187-1.26 2.514-2.49.595-2.234.595-6.892.595-6.892s0-4.658-.595-6.89ZM11.354 14.25V5.79l7.435 4.23-7.434 4.23Z"
                    />
                  </svg>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-[#002d72] text-white">
        <div className="mx-auto flex max-w-[1456px] flex-col gap-6 px-[7%] py-8 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2">
            <MedlineLogo size={56} />
          </Link>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase text-white/90">
            <li>
              <button
                type="button"
                className="cursor-pointer border-0 bg-transparent p-0 uppercase text-white/90 hover:underline"
              >
                Terms of Use
              </button>
            </li>
            <li className="text-white/40">|</li>
            <li>
              <button
                type="button"
                className="cursor-pointer border-0 bg-transparent p-0 uppercase text-white/90 hover:underline"
              >
                Privacy
              </button>
            </li>
            <li className="text-white/40">|</li>
            <li>
              <button
                type="button"
                className="cursor-pointer border-0 bg-transparent p-0 uppercase text-white/90 hover:underline"
              >
                Consumer Rights
              </button>
            </li>
          </ul>
        </div>
        <p className="mx-auto max-w-[1456px] px-[7%] pb-8 text-xs leading-relaxed text-white/80">
          © {new Date().getFullYear()} Medline. All rights reserved. &quot;We make healthcare run
          better&quot; and &quot;Medline&quot; are registered trademarks of Medline Industries, LP.
        </p>
      </div>
    </footer>
  );
}
