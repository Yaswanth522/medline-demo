import Image from "next/image";
import Link from "next/link";

export function HowWeDoItSection() {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex w-full max-w-[1708px] flex-wrap">
        <div className="flex w-full flex-col justify-center px-[7%] py-12 md:w-1/2 md:py-16 lg:px-12">
          <p className="text-base font-semibold uppercase tracking-wide text-[#091e42]">
            How we do it
          </p>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-[#091e42] md:text-[2.375rem]">
            One partner. That’s Medline
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#091e42]">
            Imagine partnering with a manufacturer and distributor that supports you with dedicated
            teams, specialized tools and the most resilient supply chain in healthcare. That’s
            Medline. As the largest provider of medical-surgical products and supply chain solutions
            serving all points of care, Medline offers end-to-end support to providers of any size.
          </p>
        </div>
        <div className="how-we-video-bg relative flex min-h-[280px] w-full items-center justify-center bg-contain bg-center bg-no-repeat md:min-h-[420px] md:w-1/2">
          <Link
            href="https://www.youtube.com/watch?v=mqluu806Hw4&autoplay=1"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center p-[24%] outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0052cc]"
            aria-label="Play video on YouTube"
          >
            <Image
              src="/ref/homepage_play_btn.webp"
              alt=""
              width={120}
              height={120}
              className="drop-shadow-lg"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
