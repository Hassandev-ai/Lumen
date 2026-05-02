import { Zap, Palette, Rocket, Shield, Wand2, Globe2 } from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "AI that gets you",
    desc: "Prompts in, polished pages out. Your aesthetic, automated.",
    color: "from-[hsl(270_95%_65%)] to-[hsl(330_100%_70%)]",
  },
  {
    icon: Zap,
    title: "Lightning ship",
    desc: "From idea to live in minutes. No setup, no servers, no stress.",
    color: "from-[hsl(25_100%_70%)] to-[hsl(330_100%_70%)]",
  },
  {
    icon: Palette,
    title: "Drip-worthy design",
    desc: "Trendy templates and tokens so everything just looks good.",
    color: "from-[hsl(190_95%_60%)] to-[hsl(270_95%_65%)]",
  },
  {
    icon: Rocket,
    title: "Built to scale",
    desc: "Goes from your group chat to going viral without breaking a sweat.",
    color: "from-[hsl(80_90%_60%)] to-[hsl(190_95%_60%)]",
  },
  {
    icon: Shield,
    title: "Privacy-first",
    desc: "Your data, your rules. Encrypted by default. Always.",
    color: "from-[hsl(270_95%_65%)] to-[hsl(190_95%_60%)]",
  },
  {
    icon: Globe2,
    title: "Global by default",
    desc: "30+ languages, edge-fast everywhere. Yes, even on 3G.",
    color: "from-[hsl(330_100%_70%)] to-[hsl(25_100%_75%)]",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 sm:py-32 relative">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-semibold">
            Features
          </span>
          <h2 className="mt-4 font-display font-bold text-4xl sm:text-5xl tracking-tight">
            Everything you need.{" "}
            <span className="gradient-text">Nothing you don't.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A toolkit designed for creators who move fast and care about the details.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <article
              key={f.title}
              className="hover-lift group relative rounded-3xl glass p-6 sm:p-7 shadow-soft"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div
                className={`inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
              >
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display font-semibold text-xl">{f.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
