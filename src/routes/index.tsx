import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowDown, Linkedin } from "lucide-react";
import { useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import bookHero from "@/assets/book-cover-9-principles.png";

import samreshAuthor from "@/assets/samresh-headshot-formal.jpg";
import samreshEditorial from "@/assets/samresh-bw-executive.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samresh Kumar - 9 Principles" },
      { name: "description", content: "Samresh Kumar - business builder, CEO, private equity investor and writer of 9 Principles. A modern guide to clarity, discipline and inner transformation." },
      { property: "og:title", content: "Samresh Kumar - 9 Principles" },
      { property: "og:description", content: "Business builder, CEO, investor and writer of 9 Principles." },
      { property: "og:url", content: "https://samreshkumar.com/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Samresh Kumar - 9 Principles" },
      { name: "twitter:description", content: "Business builder, CEO, investor and writer of 9 Principles." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/18af7edb-9bb1-45e9-8d06-32011e193d99/id-preview-c41ff852--ba43378b-b192-4093-879c-766f05745d49.lovable.app-1781349420135.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/18af7edb-9bb1-45e9-8d06-32011e193d99/id-preview-c41ff852--ba43378b-b192-4093-879c-766f05745d49.lovable.app-1781349420135.png" },
    ],
    links: [
      { rel: "canonical", href: "https://samreshkumar.com/" },
      { rel: "preload", as: "image", href: samreshAuthor, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Samresh Kumar",
          jobTitle: "CEO, Investor and Author",
          url: "https://samreshkumar.com",
          sameAs: [
            "https://www.linkedin.com/in/samresh/",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Samresh Kumar",
          url: "https://samreshkumar.com",
        }),
      },
    ],
  }),
  component: HomePage,
});

const PRINCIPLES = [
  ["Focus on the Now", "Own the moment, win the day."],
  ["Control the Controllables", "Let go, find peace."],
  ["Follow the Process", "Focus on the journey, not the outcome."],
  ["Manage Your Emotions", "Feel deeply, respond wisely."],
  ["Be Grateful Always", "Ground yourself in appreciation."],
  ["Protect and Grow Self-Love", "Your most important relationship."],
  ["Bulletproof Self-Confidence", "Through competence."],
  ["Build Quality Relationships", "Be authentic, be present."],
  ["Master the Story You Tell Yourself", "You become the story you tell."],
];

const STATS = [
  ["300+", "Transactions structured"],
  ["USD 2.0 Bn+", "Capital invested"],
  ["USD 1.5 Bn+", "Capital raised"],
];

function HomePage() {
  useReveal();
  const navigate = useNavigate();
  const [unlocking, setUnlocking] = useState(false);

  const handleUnlock = () => {
    if (unlocking) return;
    setUnlocking(true);
    setTimeout(() => navigate({ to: "/pre-launch" }), 1600);
  };


  return (
    <>
      {/* HERO - airy, white, premium */}
      <section className="relative bg-white text-[var(--ink)] pt-24 md:pt-44 pb-10 md:pb-32 overflow-hidden">
        <div className="container-x grid md:grid-cols-12 gap-12 md:gap-14 items-center relative">
          <div className="md:col-span-6 order-2 md:order-1">
            <div className="mb-8">
              <span className="eyebrow">Business Builder · CEO · Investor · Speaker </span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl lg:text-[8.5rem] leading-[0.95] tracking-[-0.035em] text-[var(--ink)]">
              <span className="italic font-light text-[var(--crimson)]">Samresh </span>
              <span className="italic font-light text-[var(--ink)]">Kumar.</span>
              <span className="sr-only"> — Writer of 9 Principles, a guide to inner transformation.</span>
            </h1>
            <p className="mt-5 md:mt-10 font-display text-xl md:text-3xl text-[var(--ink)]/85 leading-snug max-w-xl tracking-tight">
              Writer of <span className="italic text-[var(--crimson)]">9 Principles</span> - to live a life from the inside out.
            </p>
            <p className="mt-6 max-w-lg text-base md:text-lg text-[var(--ink)]/60 leading-relaxed font-light">
              25+ years of building Businesses across Vietnam, India, SE Asia, UK and USA -
              now sharing the inner principles that quietly shaped it all.
            </p>

            <div className="mt-6 md:mt-14 flex flex-wrap gap-4">
              <a
                href="#author"
                className="group inline-flex items-center gap-3 border border-[var(--ink)] text-[var(--ink)] px-7 py-4 font-condensed uppercase tracking-[0.28em] text-xs hover:bg-[var(--ink)] hover:text-white transition-colors"
              >
                Read my story <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="md:col-span-6 order-1 md:order-2 relative">
            {/* Decorative crimson block - offset for editorial feel */}
            <div className="hidden md:block absolute -top-6 -right-6 w-2/3 h-[88%] bg-[var(--crimson)]/10" aria-hidden />
            <div className="hidden md:block absolute -bottom-6 -left-6 w-24 h-24 border-l-2 border-b-2 border-[var(--crimson)]" aria-hidden />


            <div className="absolute -inset-10 bg-[var(--crimson)]/10 blur-3xl rounded-full glow-pulse" aria-hidden />

            <div className="relative overflow-hidden aspect-[3/4] w-full max-w-[420px] md:max-w-none mx-auto group">
              <img
                src={samreshAuthor}
                alt="Samresh Kumar - writer, entrepreneur and investor"
                width={1200}
                height={1600}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-top ken-burns transition-transform duration-700 group-hover:scale-[1.10]"
              />
              {/* Soft ink gradient at bottom for depth */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--ink)]/55 via-[var(--ink)]/10 to-transparent" />


              <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--crimson)]" />
            </div>
          </div>
        </div>
      </section>


      {/* QUOTE / TRANSITION */}
      <section className="bg-white border-y border-[var(--ink)]/10 py-10 md:py-32">
        <div className="container-x max-w-4xl mx-auto text-center fade-up">
          <p className="font-display italic text-2xl md:text-5xl leading-[1.25] text-[var(--ink)] tracking-tight">
            "Live your life guided by your principles."
          </p>
          <p className="mt-8 font-condensed uppercase tracking-[0.32em] text-base">
            - Aravinda de Silva
          </p>
          <p className="mt-2 font-condensed uppercase tracking-[0.32em] text-xs text-[var(--crimson)]">
            World Cup-Winning Cricketer and Business Leader
          </p>
        </div>
      </section>

      {/* ABOUT THE AUTHOR */}
      <section id="author" className="bg-white py-12 md:py-32">
        <div className="container-x grid md:grid-cols-12 gap-8 md:gap-20 items-start">
          <div className="md:col-span-5 fade-up md:sticky md:top-32">
            <div className="relative overflow-hidden group">
              <img
                src={samreshEditorial}
                alt="Samresh Kumar portrait"
                className="w-full aspect-[4/5] object-cover ken-burns transition-transform duration-700 group-hover:scale-[1.10]"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[var(--crimson)]" />
            </div>
          </div>

          <div className="md:col-span-7 fade-up">
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-10 h-px bg-[var(--crimson)]" />
              <span className="eyebrow">The Writer</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-[var(--ink)] tracking-tight">
              Two decades.<br />
              <span className="italic font-light text-[var(--crimson)]">One quiet conviction.</span>
            </h2>
            <p className="mt-8 text-base md:text-lg text-[var(--ink)]/75 leading-relaxed font-light">
              A passionate business builder, CEO and astute private equity investor. Leveraging deep
              global experience across multi-billion-dollar companies, investment funds and ultra-high-growth ventures,
              Samresh shapes the vision of an organization and achieves it through ruthless, people-centric execution.
            </p>
            <p className="mt-5 text-base md:text-lg text-[var(--ink)]/75 leading-relaxed font-light">
              He has structured, negotiated and closed <span className="text-[var(--ink)] font-medium">over 300 transactions</span>,
              invested <span className="text-[var(--ink)] font-medium">more than USD 2.0 billion</span>, and raised
              <span className="text-[var(--ink)] font-medium"> over USD 1.5 billion</span> in equity and debt capital.
            </p>

            <div className="mt-8 md:mt-12 grid grid-cols-3 gap-4 md:gap-8">
              {STATS.map(([n, l]) => (
                <div key={l} className="border-t border-[var(--ink)] pt-4">
                  <div className="font-display text-2xl md:text-4xl text-[var(--crimson)] leading-none tracking-tight">{n}</div>
                  <div className="mt-3 font-condensed uppercase tracking-[0.22em] text-[10px] md:text-xs text-[var(--ink)]/60">{l}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 md:mt-12 space-y-4 md:space-y-5 text-base text-[var(--ink)]/70 leading-relaxed font-light">
              <p>
                Currently Founder and CEO of <span className="text-[var(--ink)] font-medium">Mega Energy</span>,
                in an exclusive JV with August Energy in Vietnam for an Energy-as-a-Service business.
                Previously, as Founder, Chairman and CEO of <span className="text-[var(--ink)] font-medium">SkyX Solar</span>,
                he built one of Vietnam's leading renewable energy players from scratch - raising ~USD 100 million from
                VinaCapital and EDF Renewables before a successful exit.
              </p>
              <p>
                Earlier roles include Managing Director at <span className="text-[var(--ink)] font-medium">VinaCapital</span>,
                EVP at <span className="text-[var(--ink)] font-medium">Masan Group</span>, core team at <span className="text-[var(--ink)] font-medium">SUN Group</span>,
                and management consultant at <span className="text-[var(--ink)] font-medium">Accenture</span>.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[var(--ink)]/10 flex flex-wrap gap-x-6 gap-y-2 font-condensed uppercase tracking-[0.22em] text-[11px] text-[var(--ink)]/60">
              <span>MBA · IIM Calcutta</span>
              <span className="text-[var(--ink)]/20">/</span>
              <span>B.Tech · IIT Delhi</span>
              <span className="text-[var(--ink)]/20">/</span>
              <span>Independent Director · Vietnam</span>
            </div>
            <div className="mt-3 font-condensed uppercase tracking-[0.22em] text-[11px] text-[var(--crimson)]">
              Solar CEO of the Year · Master Entrepreneur Award
            </div>

            <a
              href="https://www.linkedin.com/in/samresh"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 border border-[var(--ink)] text-[var(--ink)] px-6 py-3 font-condensed uppercase tracking-[0.28em] text-xs hover:bg-[var(--ink)] hover:text-white transition-colors"
            >
              <Linkedin size={16} strokeWidth={2} />
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* BOOK INTRO - light section, book-forward */}
      <section id="book" className="bg-[var(--paper)] py-12 md:py-32 border-y border-[var(--ink)]/10">
        <div className="container-x grid md:grid-cols-2 gap-8 md:gap-20 items-center">
          <div className="fade-up order-1 md:order-1 relative">
            <div className="absolute -inset-10 bg-[var(--crimson)]/8 blur-3xl rounded-full glow-pulse" />
            <img
              src={bookHero}
              alt="9 Principles book cover"
              className="relative w-full max-w-[300px] md:max-w-sm mx-auto drop-shadow-2xl book-float"
            />
          </div>
          <div className="fade-up order-2 md:order-2">
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-10 h-px bg-[var(--crimson)]" />
              <span className="eyebrow">Now - His First Book</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-[var(--ink)] tracking-tight">
              9 Principles.
              <span className="block italic font-light text-[var(--crimson)] mt-2">to live a life from the inside out.</span>
            </h2>
            <div className="mt-8 space-y-5 text-base md:text-lg text-[var(--ink)]/70 leading-relaxed font-light">
              <p>
                25+ Years of building Businesses across India, Vietnam and Sri Lanka, by every external
                measure Samresh was succeeding. Inside, something was missing.
              </p>
              <p>
                The education from IIT and IIM Calcutta - and years at world-class firms - had prepared him
                brilliantly for the external game. It taught him almost nothing about the internal one.
              </p>
              <p className="font-display italic text-xl text-[var(--ink)]">
                Nine timeless inner principles - lived, tested, and quietly transformative.
              </p>
            </div>
            <div className="mt-10">
              <Link
                to="/pre-launch"
                className="inline-flex items-center gap-3 bg-[var(--crimson)] text-white px-7 py-4 font-condensed uppercase tracking-[0.28em] text-xs hover:bg-[var(--crimson-deep)] transition-colors"
              >
                Join the early reader list <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9 PRINCIPLES - clean white grid */}
      <section className="bg-white py-12 md:py-32">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto fade-up mb-10 md:mb-24">
            <span className="eyebrow">The Framework</span>
            <h2 className="font-display text-4xl md:text-7xl mt-4 leading-tight text-[var(--ink)] tracking-tight">
              The Nine <span className="italic font-light text-[var(--crimson)]">Principles</span>
            </h2>
            <div className="w-10 h-px bg-[var(--crimson)] mx-auto mt-8" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--ink)]/10 border border-[var(--ink)]/10">
            {PRINCIPLES.slice(0, 4).map(([name, tag], i) => (
              <div
                key={name}
                className="group bg-white p-8 md:p-10 hover:bg-[var(--paper)] transition-colors"
              >
                <span className="font-display text-5xl md:text-6xl text-[var(--crimson)]/25 group-hover:text-[var(--crimson)] transition-colors leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-xl md:text-2xl text-[var(--ink)] tracking-tight">{name}</h3>
                <p className="mt-3 text-sm text-[var(--ink)]/55 font-light leading-relaxed">{tag}</p>
              </div>
            ))}
            <div className="sm:col-span-2 lg:col-span-2 bg-[var(--ink)] p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-white">
              <div className="md:max-w-md">
                <span className="font-display text-5xl md:text-6xl text-[var(--crimson)] leading-none">+5</span>
                <h3 className="mt-6 font-display text-xl md:text-2xl tracking-tight">Five more principles await.</h3>
                <p className="mt-3 text-sm text-white/65 font-light leading-relaxed">
                  Enter your email to unlock the full nine.
                </p>
              </div>
              <button
                type="button"
                onClick={handleUnlock}
                className="shrink-0 inline-flex items-center justify-between gap-3 bg-[var(--crimson)] text-white px-6 py-4 font-condensed uppercase tracking-[0.28em] text-xs hover:bg-[var(--crimson-deep)] transition-colors"
              >
                Unlock all nine <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* UNLOCK TRANSITION OVERLAY */}
      {unlocking && (
        <div className="fixed inset-0 z-[100] pointer-events-none unlock-overlay">
          <div className="absolute inset-0 unlock-fog" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex flex-col items-center gap-6">
              <div className="unlock-ring" />
              <p className="font-condensed uppercase tracking-[0.4em] text-xs text-[var(--ink)]/70 unlock-text">
                Unlocking
              </p>
            </div>
          </div>
        </div>
      )}
    </>

  );
}
