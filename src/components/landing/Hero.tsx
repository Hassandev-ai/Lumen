import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden mesh-bg">
      {/* Decorative blobs — pure CSS, GPU-friendly */}
      <div
        aria-hidden
        className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-blob"
      />
      <div
        aria-hidden
        className="absolute top-20 -right-24 h-80 w-80 rounded-full bg-accent-pink/30 blur-3xl animate-blob"
        style={{ animationDelay: "-6s" }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-cyan/25 blur-3xl animate-blob"
        style={{ animationDelay: "-12s" }}
      />

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium animate-fade-in-up">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>New: AI templates that actually slap</span>
          </div>

          <h1
            className="mt-6 font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight animate-fade-in-up"
            style={{ animationDelay: "80ms" }}
          >
            Build bold.{" "}
            <span className="gradient-text bg-[length:200%_200%] animate-gradient-shift">
              Ship fast.
            </span>{" "}
            Stay you.
          </h1>

          <p
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "160ms" }}
          >
            Lumen is the creative playground where ideas turn into launches —
            no fluff, no friction, just vibes and velocity.
          </p>

          <div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "240ms" }}
          >
            <Button
              size="lg"
              className="shine rounded-full px-8 h-14 text-base font-semibold bg-gradient-hero text-white shadow-glow hover:shadow-neon transition-shadow"
            >
              Start for free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 h-14 text-base font-semibold glass border-foreground/10 hover:bg-white/80"
            >
              Watch demo
            </Button>
          </div>

          <p
            className="mt-6 text-sm text-muted-foreground animate-fade-in-up"
            style={{ animationDelay: "320ms" }}
          >
            ✦ Free forever plan · No credit card · Cancel anytime
          </p>
        </div>

        {/* Floating preview card */}
        <div
          className="mt-16 sm:mt-20 max-w-4xl mx-auto animate-fade-in-up"
          style={{ animationDelay: "400ms" }}
        >
          <div className="glass rounded-3xl p-2 sm:p-3 shadow-soft animate-float">
            <div className="rounded-2xl bg-gradient-hero p-8 sm:p-12 text-white">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  { l: "Active users", v: "128K" },
                  { l: "Avg. ship time", v: "6 min" },
                  { l: "Vibe score", v: "11/10" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-xl bg-white/15 backdrop-blur p-4 sm:p-5 border border-white/20"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-bold">{s.v}</div>
                    <div className="text-xs sm:text-sm text-white/80 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
