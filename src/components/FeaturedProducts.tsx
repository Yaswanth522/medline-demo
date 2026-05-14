import Image from "next/image";

const cards = [
  {
    image: "/ref/DME_homepage_image-copy.webp",
    alt: "A man, seated in a wheelchair at home, works on his laptop while drinking a cup of coffee.",
    title: "Durable medical equipment",
    body: "Offering a broad range of DME and mobility aids that last.",
    cta: "Explore DME products",
    href: "https://www.medline.com/capabilities/durable-medical-equipment/?icamp=hp_fp:mktg:032426",
  },
  {
    image: "/ref/Lab_Supplies_image-copy.webp",
    alt: "A woman in a lab coat checks on laboratory supplies stored on shelves in a supply room.",
    title: "Lab supplies",
    body: "Get the laboratory supplies you need, delivered when you need them.",
    cta: "Explore lab supplies",
    href: "https://www.medline.com/lab/supplies/?icamp=hp_fp:mktg:032426",
  },
  {
    image: "/ref/Sterile_processing_supplies_image-copy.webp",
    alt: "A man in scrubs sorts sterile processing supplies in a small bin.",
    title: "Sterile processing supplies",
    body: "Set up your SPD for success at every step with the right products.",
    cta: "Explore sterile processing supplies",
    href: "https://www.medline.com/perioperative/sterile-processing-products/?icamp=hp_fp:mktg:032426",
  },
] as const;

export function FeaturedProducts() {
  return (
    <section className="border-b border-neutral-200 bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1456px] px-[7%]">
        <p className="text-base font-semibold uppercase tracking-wide text-[#091e42]">
          Featured products
        </p>
        <h2 className="mt-2 max-w-4xl text-3xl font-bold leading-tight text-[#091e42] md:text-[2.375rem]">
          The products you need across all points of care, from a supplier you trust
        </h2>
        <p className="mt-4 max-w-5xl text-base leading-relaxed text-[#091e42]">
          When you choose Medline medical products, you get what you need to deliver the best care.
          With a broad assortment of ~335,000 med-surg products designed to support providers across
          all points of care—including Surgical Solutions, Front Line Care, and Laboratory &amp;
          Diagnostics—Medline delivers the value, reliability and performance you can count on.
        </p>
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {cards.map((c) => (
            <article key={c.title}>
              <div className="overflow-hidden rounded-sm">
                <Image
                  src={c.image}
                  alt={c.alt}
                  width={373}
                  height={249}
                  className="h-auto w-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-2xl font-bold leading-tight text-[#091e42] md:text-[1.75rem]">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-800">{c.body}</p>
              <p className="mt-3">
                <a
                  href={c.href}
                  className="text-sm font-bold text-[#0052cc] underline-offset-2 hover:underline"
                >
                  {c.cta}
                </a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
