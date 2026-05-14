import { newsItems } from "@/data/news";

export function NewsSection() {
  return (
    <section className="border-b border-neutral-200 bg-white px-[7%] py-12 md:py-16">
      <div className="mx-auto max-w-[1456px]">
        <h2 className="text-center text-3xl font-bold text-[#091e42] md:text-left md:text-[2.375rem]">
          News coverage
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3 md:gap-6">
          {newsItems.map((n) => (
            <li
              key={n.id}
              className="rounded-lg border border-[#8993A4] bg-white p-5 text-left shadow-sm"
            >
              <time className="text-sm text-[#27375c]" dateTime={n.date}>
                {n.date}
              </time>
              <h3 className="mt-2 text-xl font-semibold leading-snug text-[#091e42]">
                <a
                  href={n.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0052cc] hover:underline"
                >
                  {n.title}
                </a>
              </h3>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center md:justify-end">
          <a
            href="https://newsroom.medline.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0052cc] bg-[#0052cc] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-transparent hover:text-[#0057cc]"
          >
            See more press releases <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
