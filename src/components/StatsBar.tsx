const stats = [
  { line1: "~335,000", line2: "med-surg products" },
  { line1: "29 million+", line2: "sq ft of warehousing" },
  { line1: "45,000+", line2: "employees globally" },
  { line1: "Next-day delivery", line2: "to 95% of U.S. customers" },
] as const;

export function StatsBar() {
  return (
    <section className="bg-[#002d72] px-[7%] py-10 text-white md:py-14">
      <div className="mx-auto grid max-w-[1456px] gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {stats.map((s) => (
          <div key={s.line2} className="text-center md:text-left">
            <p className="text-3xl font-bold leading-tight md:text-[2.375rem]">
              {s.line1}
              <br />
              <span className="text-xl font-normal md:text-2xl">{s.line2}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
