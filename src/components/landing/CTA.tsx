import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section id="cta" className="py-24 sm:py-32">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-hero p-10 sm:p-16 text-center text-white shadow-glow">
          {/* decorative orbs */}
          <div
            aria-hidden
            className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/20 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-black/20 blur-3xl"
          />

          <div className="relative">
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight">
              Your idea called.{" "}
              <span className="block sm:inline">It wants to launch.</span>
            </h2>
            <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
              Join 2 million+ creators turning thoughts into things on Lumen. Free forever, glow-up included.
            </p>

            <form
              className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="cta-email" className="sr-only">Email</label>
              <input
                id="cta-email"
                type="email"
                required
                placeholder="you@vibes.com"
                className="flex-1 h-14 rounded-full px-6 text-foreground placeholder:text-muted-foreground bg-white outline-none ring-0 focus:ring-4 focus:ring-white/40 transition"
              />
              <Button
                type="submit"
                size="lg"
                className="shine h-14 rounded-full px-7 bg-foreground text-background hover:bg-foreground/90 font-semibold"
              >
                Get started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>

            <p className="mt-4 text-sm text-white/75">
              No spam. Just good stuff. Unsubscribe whenever.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
