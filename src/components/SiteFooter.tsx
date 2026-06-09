import { Link } from "@tanstack/react-router";
import { Linkedin, Facebook, Instagram } from "lucide-react";

const socials = [
  { href: "https://www.linkedin.com/in/samresh/", icon: Linkedin, label: "LinkedIn" },
  { href: "https://www.facebook.com/people/NinebySam/61572011407811/", icon: Facebook, label: "Facebook" },
  { href: "https://www.instagram.com/ninebysam?igsh=MTUxMTB1NGx0Y2dyNA==", icon: Instagram, label: "Instagram" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--light-text)] border-t-2 border-[var(--crimson)]">
      <div className="container-x py-14 grid grid-cols-1 md:grid-cols-3 items-center gap-8">
        <div className="font-display text-2xl tracking-wide">
          {"\u200B"}
        </div>
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-8 font-condensed uppercase tracking-[0.18em] md:tracking-[0.22em] text-[11px] md:text-xs">
          <Link to="/" className="hover:text-[var(--crimson)] whitespace-nowrap">Home</Link>
          <Link to="/about" className="hover:text-[var(--crimson)] whitespace-nowrap">The Journey</Link>
          <Link to="/blog" className="hover:text-[var(--crimson)] whitespace-nowrap">Blogs</Link>
          <Link to="/contact" className="hover:text-[var(--crimson)] whitespace-nowrap">Contact</Link>
        </nav>
        <div className="flex md:justify-end gap-5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-[var(--crimson)] hover:text-[var(--crimson)] transition-colors"
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col md:flex-row gap-2 justify-between text-xs text-[var(--light-text)]/60 font-condensed uppercase tracking-[0.2em]">
          <span>© 2026 Samresh Kumar. All rights reserved.</span>
          <span>Developed by <a href="https://viralmarketingtrends.com/" target="_blank" rel="noopener noreferrer" className="text-[var(--crimson)] hover:underline">Viral Marketing Trends</a></span>
          <span>9 Principles - Read · Reflect · Transform</span>
        </div>

      </div>
    </footer>
  );
}
