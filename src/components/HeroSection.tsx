const HERO_DESKTOP =
  "https://www.medline.com/wp-content/uploads/2026/03/Homepage_Updated_Banner_Desktop-scaled.png";
const HERO_TABLET =
  "https://www.medline.com/wp-content/uploads/2025/12/mdln-day2-home-hero-desktop-scaled.webp";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#002d72]">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
        style={{ backgroundImage: `url(${HERO_TABLET})` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-cover bg-[position:right_top] bg-no-repeat md:block"
        style={{ backgroundImage: `url(${HERO_DESKTOP})` }}
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-[1456px] flex-wrap px-[7%] py-[5%] md:py-[5%]">
        <div className="w-full md:w-1/2 md:pr-8">
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            We make healthcare run better
            <sup>
              <small className="align-super text-[0.45em] font-normal">®</small>
            </sup>
          </h1>
          <h2 className="mt-4 text-2xl font-normal leading-snug text-white md:text-[2rem]">
            by delivering improved clinical, financial and operational outcomes.
          </h2>
          <p className="home-bnr-anchor mt-6 text-lg">
            <a
              href="https://www.medline.com/about-us/who-we-serve/"
              className="text-[#b2d4ff] underline decoration-[#b2d4ff] underline-offset-2 hover:text-white"
            >
              See who we serve <span className="text-2xl">→</span>
            </a>
          </p>
        </div>
        <div className="mt-6 flex w-full justify-center md:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ref/mdln-day22-home-hero-mobile.webp"
            alt=""
            width={400}
            height={400}
            className="max-h-[min(400px,70vw)] w-auto object-contain"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
