import { Github, Instagram, Twitter, Youtube } from "lucide-react";

const cols = [
  {
    title: "Product",
    links: ["Features", "Templates", "Pricing", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Help center", "Community", "Status"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Cookies", "Security"],
  },
];

const socials = [
  { icon: Twitter, label: "Twitter" },
  { icon: Instagram, label: "Instagram" },
  { icon: Youtube, label: "YouTube" },
  { icon: Github, label: "GitHub" },
];

const Footer = () => {
  return (
    <footer className="pt-20 pb-10 border-t border-border/60 mt-10">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 font-display font-bold text-xl">
              <span className="inline-block h-7 w-7 rounded-lg bg-gradient-hero" aria-hidden />
              <span className="gradient-text">lumen</span>
            </a>
            <p className="mt-4 text-muted-foreground max-w-xs">
              Build bold. Ship fast. Stay you. Made with love for the next generation of creators.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="h-10 w-10 inline-flex items-center justify-center rounded-full glass hover:bg-foreground hover:text-background transition-colors"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                {c.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-foreground/80 hover:text-primary transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Lumen Labs. All rights reserved.</p>
          <p>Made with ✨ on planet Earth.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
