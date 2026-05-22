import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--ink)]/95 backdrop-blur-md py-4 border-b border-white/5">
        <div className="container-x flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-xl md:text-2xl tracking-wide leading-none flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <span className="text-[var(--crimson)]">Samresh</span>
            <span className="text-[var(--cream)]">Kumar</span>
          </Link>
          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="font-condensed uppercase tracking-[0.22em] text-xs text-[var(--cream)]/80 hover:text-[var(--crimson)] transition-colors"
                activeProps={{ className: "text-[var(--crimson)]" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <button
            aria-label="Menu"
            className="md:hidden text-[var(--cream)]"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-[var(--ink)] md:hidden flex flex-col items-center justify-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-display text-4xl text-[var(--cream)] hover:text-[var(--crimson)]"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
