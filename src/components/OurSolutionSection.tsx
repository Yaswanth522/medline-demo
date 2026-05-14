import Image from "next/image";

const pillars = [
  {
    icon: "/ref/wordl_class_products_icon_image.svg",
    title: "World-class products",
    href: "https://www.medline.com/about-us/product-portfolio/",
    label: "Learn more",
  },
  {
    icon: "/ref/SYM_Trucks.svg",
    title: "Supply chain resilience",
    href: "https://www.medline.com/supply-chain/",
    label: "Discover the difference",
  },
  {
    icon: "/ref/SYM_Clinical.svg",
    title: "Clinical solutions",
    href: "https://www.medline.com/about-us/clinical-solutions/",
    label: "Get more information",
  },
] as const;

export function OurSolutionSection() {
  return (
    <section className="bg-[#f4f5f7] py-12 md:py-16">
      <div className="mx-auto max-w-[1456px] px-[7%] text-center">
        <p className="text-lg font-bold uppercase tracking-wide text-[#27375c]">Our solution</p>
        <h2 className="mx-auto mt-2 max-w-4xl text-3xl font-bold leading-tight text-[#091e42] md:text-[2.375rem]">
          We focus on solving problems across the continuum of care
        </h2>
        <div className="mx-auto mt-8 hidden max-w-5xl md:block">
          <Image
            src="/ref/our_solutions_container_homepage_image.svg"
            alt=""
            width={1200}
            height={346}
            className="h-auto w-full"
          />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {pillars.map((p) => (
            <div key={p.title} className="flex flex-col items-center text-center">
              <div className="mb-4 max-w-[320px] md:hidden">
                <Image src={p.icon} alt="" width={320} height={213} className="h-auto w-full" />
              </div>
              <h3 className="text-xl font-bold text-[#091e42] md:text-[1.75rem]">{p.title}</h3>
              <p className="mt-3">
                <a
                  href={p.href}
                  className="text-base font-bold text-[#0052cc] hover:underline"
                >
                  {p.label} <span aria-hidden>→</span>
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
