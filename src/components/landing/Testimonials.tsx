const testimonials = [
  {
    quote: "Launched my whole brand in a weekend. My followers thought I hired an agency.",
    name: "Maya R.",
    handle: "@mayabuilds",
    accent: "from-[hsl(270_95%_65%)] to-[hsl(330_100%_70%)]",
  },
  {
    quote: "It's giving 'finally a tool that doesn't look like it was made in 2014'.",
    name: "Jordan K.",
    handle: "@jord.codes",
    accent: "from-[hsl(190_95%_60%)] to-[hsl(270_95%_65%)]",
  },
  {
    quote: "Faster than my morning iced matcha. I'm obsessed.",
    name: "Alex P.",
    handle: "@alexships",
    accent: "from-[hsl(25_100%_70%)] to-[hsl(330_100%_70%)]",
  },
  {
    quote: "I deleted three other apps after one day on Lumen. No regrets.",
    name: "Sofia L.",
    handle: "@sofiamakes",
    accent: "from-[hsl(80_90%_60%)] to-[hsl(190_95%_60%)]",
  },
  {
    quote: "Pretty AND performant on my old phone? Witchcraft.",
    name: "Devon M.",
    handle: "@devontech",
    accent: "from-[hsl(330_100%_70%)] to-[hsl(25_100%_75%)]",
  },
];

const Testimonials = () => {
  // Duplicate list for seamless marquee
  const loop = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block rounded-full bg-accent-cyan/15 text-[hsl(190_70%_35%)] px-4 py-1.5 text-sm font-semibold">
            Loved by
          </span>
          <h2 className="mt-4 font-display font-bold text-4xl sm:text-5xl tracking-tight">
            The internet's{" "}
            <span className="gradient-text">favorite people.</span>
          </h2>
        </div>
      </div>

      <div className="mt-16 relative">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="overflow-hidden">
          <div className="flex gap-5 w-max animate-marquee will-change-transform">
            {loop.map((t, i) => (
              <article
                key={i}
                className="w-[300px] sm:w-[360px] shrink-0 rounded-3xl glass p-6 shadow-soft"
              >
                <div className="text-3xl leading-none gradient-text font-display">"</div>
                <p className="mt-2 text-foreground/90 leading-relaxed">{t.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div
                    className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.accent}`}
                    aria-hidden
                  />
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.handle}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
