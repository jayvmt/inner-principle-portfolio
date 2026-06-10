import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "The Journey" },
  { to: "/blog", label: "Blogs" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md py-5 border-b border-[var(--ink)]/8">
        <div className="container-x flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-xl md:text-2xl tracking-tight leading-none flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <span className="text-[var(--crimson)]">Samresh</span>
            <span className="text-[var(--ink)]">Kumar</span>
          </Link>
          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="font-condensed uppercase tracking-[0.28em] text-xs text-[var(--ink)]/70"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/pre-launch"
              className="font-condensed uppercase tracking-[0.28em] text-xs bg-[var(--crimson)] text-white px-5 py-2.5 hover:bg-[var(--crimson-deep)] transition-colors"
            >
              Order Now
            </Link>
          </nav>
          <button
            aria-label="Menu"
            className="md:hidden text-[var(--ink)]"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-white md:hidden flex flex-col items-center justify-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-display text-4xl text-[var(--ink)]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/pre-launch"
            onClick={() => setOpen(false)}
            className="font-condensed uppercase tracking-[0.28em] text-sm bg-[var(--crimson)] text-white px-8 py-3.5 hover:bg-[var(--crimson-deep)] transition-colors"
          >
            Order Now
          </Link>
        </div>
      )}
    </>
  );
}
