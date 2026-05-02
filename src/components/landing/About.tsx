const stats = [
  { v: "2M+", l: "creators onboard" },
  { v: "150+", l: "countries" },
  { v: "99.9%", l: "uptime" },
  { v: "4.9★", l: "app store rating" },
];

const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual */}
          <div className="relative order-last lg:order-first">
            <div className="aspect-square rounded-[2.5rem] bg-gradient-hero p-1 shadow-glow">
              <div className="h-full w-full rounded-[2.3rem] bg-background/20 backdrop-blur-xl p-6 sm:p-10 grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-white/80 shadow-soft p-5 flex flex-col justify-between hover-lift">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Today
                  </span>
                  <div>
                    <div className="font-display text-4xl font-bold">+248%</div>
                    <div className="text-sm text-muted-foreground mt-1">growth this week</div>
                  </div>
                </div>
                <div className="rounded-3xl bg-foreground text-background shadow-soft p-5 flex flex-col justify-between hover-lift">
                  <span className="text-xs font-semibold opacity-70 uppercase tracking-wider">
                    Live
                  </span>
                  <div>
                    <div className="font-display text-4xl font-bold">12.4k</div>
                    <div className="text-sm opacity-70 mt-1">visitors right now</div>
                  </div>
                </div>
                <div className="col-span-2 rounded-3xl bg-white/80 shadow-soft p-5 hover-lift">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Vibe meter
                  </div>
                  <div className="mt-3 h-3 rounded-full bg-muted overflow-hidden">
                    <div className="h-full w-[88%] rounded-full bg-gradient-hero animate-gradient-shift bg-[length:200%_200%]" />
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Immaculate · 88/100
                  </div>
                </div>
              </div>
            </div>
            <div
              aria-hidden
              className="absolute -z-10 -inset-10 bg-accent-cyan/20 blur-3xl rounded-full"
            />
          </div>

          {/* Copy */}
          <div>
            <span className="inline-block rounded-full bg-accent-pink/15 text-[hsl(330_70%_45%)] px-4 py-1.5 text-sm font-semibold">
              About Lumen
            </span>
            <h2 className="mt-4 font-display font-bold text-4xl sm:text-5xl tracking-tight">
              Made for the{" "}
              <span className="gradient-text">internet's main characters.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              We built Lumen because the tools you grew up with weren't made for
              you. No clunky dashboards, no 47-step tutorials. Just a fast,
              beautiful canvas to launch the thing already living rent-free in
              your head.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.l} className="rounded-2xl glass p-5 hover-lift">
                  <dt className="text-sm text-muted-foreground">{s.l}</dt>
                  <dd className="mt-1 font-display text-3xl font-bold gradient-text">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
