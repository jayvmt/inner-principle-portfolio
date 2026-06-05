import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowDown, Target, Sparkles, RefreshCw, Linkedin } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import bookHero from "@/assets/book-cover-9-principles.png";
import bookSplit from "@/assets/bdfc045d-e053-4319-b4b9-38b7f1cccd09.jpg";
import samreshAuthor from "@/assets/samresh-headshot-formal.jpg";
import samreshEditorial from "@/assets/samresh-bw-executive.jpg";
import bookStack from "@/assets/book-stack-leather-chair.jpg";
import booksRed from "@/assets/books-red-spine-dark.jpg";
import bookFlat from "@/assets/book-3d-beige-flat.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samresh Kumar - Author of 9 Principles" },
      { name: "description", content: "Samresh Kumar - business builder, CEO, private equity investor and author of 9 Principles. A modern guide to clarity, discipline and inner transformation." },
      { property: "og:title", content: "Samresh Kumar - Author of 9 Principles" },
      { property: "og:description", content: "Business builder, CEO, investor and author of 9 Principles." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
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

  return (
    <>
      {/* HERO - light, author-forward */}
      <section className="relative min-h-screen bg-[var(--cream)] text-[var(--ink)] flex items-center overflow-hidden pt-24 md:pt-28 pb-12 md:pb-20">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #8B1A1A 0%, transparent 55%)" }}
        />
        <div className="container-x grid md:grid-cols-12 gap-10 md:gap-12 items-center relative">
          <div className="md:col-span-7 order-2 md:order-1">
            <div className="eyebrow">Business Builder · CEO · Investor · Author</div>
            <h1 className="font-display mt-4 md:mt-6 text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight text-[var(--ink)]">
              Samresh <span className="block text-[var(--crimson)]">Kumar</span>
            </h1>
            <p className="mt-5 md:mt-7 font-display italic text-lg md:text-2xl text-[var(--ink)]/80 max-w-xl">
              Author of <span className="text-[var(--crimson)]">9 Principles</span> - to live a life from the inside out.
            </p>
            <p className="mt-4 md:mt-5 max-w-xl text-base md:text-lg text-[var(--ink)]/70 leading-relaxed">
              A passionate business builder, CEO and astute private equity investor.
              Two decades of global experience across Vietnam, India, SE Asia, UK and USA -
              now sharing the inner principles that quietly shaped it all.
            </p>

            <div className="mt-7 md:mt-10 flex flex-wrap gap-3 md:gap-4">
              <a
                href="#author"
                className="group inline-flex items-center gap-3 bg-[var(--ink)] text-[var(--cream)] px-5 md:px-7 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs hover:bg-[var(--charcoal)] transition-colors"
              >
                Read my story <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
              </a>
              <Link
                to="/pre-launch"
                className="group inline-flex items-center gap-3 bg-[var(--crimson)] text-[var(--cream)] px-5 md:px-7 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs hover:bg-[var(--crimson-deep)] transition-colors"
              >
                Get the book <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2 relative">
            <div className="absolute -inset-6 bg-[var(--crimson)]/15 blur-3xl rounded-full glow-pulse" />
            <div className="relative overflow-hidden rounded-sm aspect-[4/5] max-w-[300px] md:max-w-md mx-auto shadow-2xl ring-1 ring-[var(--ink)]/10">
              <img
                src={samreshAuthor}
                alt="Samresh Kumar - author, entrepreneur and investor"
                className="w-full h-full object-cover ken-burns"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT THE AUTHOR - establishes authority FIRST */}
      <section id="author" className="bg-[var(--cream)] py-14 md:py-28 border-t border-[var(--ink)]/10">
        <div className="container-x grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-5 fade-up">
            <div className="relative overflow-hidden">
              <img
                src={samreshEditorial}
                alt="Samresh Kumar portrait"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 fade-up">
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <span className="block w-12 h-px bg-[var(--crimson)]" />
              <span className="eyebrow">The Author</span>
            </div>
            <h2 className="font-display text-3xl md:text-6xl leading-[1.05] text-[var(--ink)]">
              Samresh Kumar
            </h2>
            <p className="mt-4 md:mt-6 text-base md:text-lg text-[var(--ink)]/80 leading-relaxed">
              A passionate business builder, CEO and astute private equity investor. Leveraging diverse, deep
              global experience across multi-billion-dollar companies, investment funds and ultra-high-growth ventures,
              Samresh shapes the vision of an organization and achieves it through ruthless, people-centric execution.
              He has structured, negotiated and closed <span className="font-semibold text-[var(--ink)]">over 300 transactions</span>,
              invested <span className="font-semibold text-[var(--ink)]">more than USD 2.0 billion</span>, and raised
              <span className="font-semibold text-[var(--ink)]"> over USD 1.5 billion</span> in equity and debt capital.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 md:gap-6">
              {STATS.map(([n, l]) => (
                <div key={l} className="border-t-2 border-[var(--crimson)] pt-3 md:pt-4">
                  <div className="font-display text-2xl md:text-4xl text-[var(--ink)] leading-none">{n}</div>
                  <div className="mt-2 font-condensed uppercase tracking-[0.18em] text-[10px] md:text-xs text-[var(--ink)]/65">{l}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4 text-base text-[var(--ink)]/75 leading-relaxed">
              <p>
                He is currently Founder and CEO of <span className="font-semibold text-[var(--ink)]">Mega Energy</span>,
                which has formed an exclusive JV with August Energy in Vietnam for an Energy-as-a-Service business.
                Previously, as Founder, Chairman and CEO of <span className="font-semibold text-[var(--ink)]">SkyX Solar</span>,
                he built one of Vietnam's leading renewable energy players from scratch - raising ~USD 100 million from
                VinaCapital and EDF Renewables before a successful exit.
              </p>
              <p>
                Earlier roles include Managing Director at <span className="font-semibold text-[var(--ink)]">VinaCapital</span> (USD 3.5 Bn investment group),
                EVP at <span className="font-semibold text-[var(--ink)]">Masan Group</span> - where he helped transform a USD 600 Mn promoter-driven business
                into a USD 3.5 Bn listed conglomerate in four years - core team at <span className="font-semibold text-[var(--ink)]">SUN Group</span>,
                and the start of his career as a management consultant at <span className="font-semibold text-[var(--ink)]">Accenture</span>.
              </p>
              <p className="italic text-[var(--ink)]/70">
                He has served on boards across Vietnam, India and Sri Lanka - including Gene Solutions, Ambeon Group and MIT -
                and is one of the few officially certified independent directors in Vietnam.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-condensed uppercase tracking-[0.18em] text-[11px] md:text-xs text-[var(--ink)]/70">
              <span>MBA · IIM Calcutta</span>
              <span className="text-[var(--ink)]/30">|</span>
              <span>B.Tech · IIT Delhi</span>
              <span className="text-[var(--ink)]/30">|</span>
              <span>Independent Director (Vietnam)</span>
            </div>
            <div className="mt-2 font-condensed uppercase tracking-[0.18em] text-[11px] md:text-xs text-[var(--crimson)]">
              Solar CEO of the Year · Master Entrepreneur Award
            </div>

            {/* LinkedIn CTA right next to bio */}
            <a
              href="https://www.linkedin.com/in/samresh"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 bg-[#0A66C2] text-white px-6 py-3 font-condensed uppercase tracking-[0.22em] text-xs hover:bg-[#084d92] transition-colors"
            >
              <Linkedin size={18} strokeWidth={2} />
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* BOOK INTRO */}
      <section id="book" className="bg-[var(--ink)] text-[var(--cream)] py-14 md:py-28">
        <div className="container-x grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="fade-up order-2 md:order-1">
            <img src={bookSplit} alt="Holding 9 Principles" className="w-full aspect-[4/5] object-cover" />
          </div>
          <div className="fade-up order-1 md:order-2">
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <span className="block w-12 h-px bg-[var(--crimson)]" />
              <span className="eyebrow text-[var(--crimson)]">Now - His First Book</span>
            </div>
            <h2 className="font-display text-3xl md:text-6xl leading-[1.05]">
              9 Principles - a guide to living from the inside out.
            </h2>
            <div className="mt-5 md:mt-8 space-y-4 md:space-y-5 text-base text-[var(--cream)]/80 leading-relaxed">
              <p>
                For over two decades building businesses across India, Vietnam and Sri Lanka, by every external
                measure Samresh was succeeding. Inside, something was missing.
              </p>
              <p>
                The education from IIT and IIM Calcutta - and years at world-class firms - had prepared him
                brilliantly for the external game. It taught him almost nothing about the internal one.
              </p>
              <p>
                <span className="italic font-display text-lg text-[var(--cream)]">9 Principles</span> is the result.
                Nine timeless inner principles, lived and tested, that quietly change the way you work, lead, parent,
                and show up in the world.
              </p>
            </div>
            <div className="mt-7">
              <Link
                to="/pre-launch"
                className="inline-flex items-center gap-3 bg-[var(--crimson)] text-[var(--cream)] px-6 py-3 font-condensed uppercase tracking-[0.22em] text-xs hover:bg-[var(--crimson-deep)] transition-colors"
              >
                Join the early reader list <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Book cover floating preview */}
        <div className="container-x mt-14 md:mt-20 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-10 bg-[var(--crimson)]/20 blur-3xl rounded-full glow-pulse" />
            <img
              src={bookHero}
              alt="9 Principles book cover"
              className="relative w-full max-w-[240px] md:max-w-xs mx-auto drop-shadow-2xl book-float"
            />
          </div>
        </div>
      </section>

      {/* 9 PRINCIPLES GRID */}
      <section className="bg-[var(--charcoal)] text-[var(--cream)] py-14 md:py-28">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto fade-up">
            <span className="eyebrow">The Framework</span>
            <h2 className="font-display text-3xl md:text-7xl mt-3 md:mt-4 leading-tight">The Nine Principles</h2>
            <div className="w-12 h-px bg-[var(--crimson)] mx-auto mt-4 md:mt-6" />
          </div>
          <div className="mt-10 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
            {PRINCIPLES.slice(0, 6).map(([name, tag], i) => (
              <div
                key={name}
                className="group relative bg-[var(--charcoal)] p-6 md:p-10 hover-lift hover:bg-[var(--ink)] border-l-2 border-transparent hover:border-[var(--crimson)] cursor-default"
              >
                <span className="font-display text-5xl md:text-7xl text-[var(--crimson)]/80 group-hover:text-[var(--crimson)] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 md:mt-4 font-display text-xl md:text-2xl text-[var(--cream)]">{name}</h3>
                <p className="mt-2 italic text-sm text-[var(--cream)]/60">{tag}</p>
              </div>
            ))}
            <div className="relative bg-[var(--crimson)] p-6 md:p-10 flex flex-col justify-center items-start">
              <span className="font-display text-5xl md:text-7xl text-[var(--cream)]/90">+3</span>
              <h3 className="mt-3 md:mt-4 font-display text-xl md:text-2xl text-[var(--cream)]">Three more principles await.</h3>
              <p className="mt-2 italic text-sm text-[var(--cream)]/80">Enter your email to unlock the full nine.</p>
              <Link
                to="/pre-launch"
                className="mt-5 inline-flex items-center gap-2 bg-[var(--cream)] text-[var(--crimson)] px-5 py-2.5 font-condensed uppercase tracking-widest text-sm hover:bg-[var(--ink)] hover:text-[var(--cream)] transition-colors"
              >
                Unlock all nine <ArrowDown size={16} className="-rotate-90" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BOOK GALLERY */}
      <section className="bg-[var(--ink)] py-14 md:py-28">
        <div className="container-x">
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            <img src={bookStack} alt="Stack of 9 Principles" className="w-full aspect-[3/4] object-cover fade-up" />
            <img src={booksRed} alt="Red spines of 9 Principles" className="w-full aspect-[3/4] object-cover fade-up md:translate-y-12" />
            <img src={bookFlat} alt="9 Principles flat lay" className="w-full aspect-[3/4] object-cover fade-up" />
          </div>
          <p className="text-center mt-10 md:mt-16 font-condensed uppercase tracking-[0.4em] text-lg md:text-4xl text-[var(--cream)]">
            Read · Reflect · <span className="text-[var(--crimson)]">Transform</span>
          </p>
        </div>
      </section>

      {/* WHO IS THIS FOR */}
      <section className="bg-[var(--cream)] py-14 md:py-28">
        <div className="container-x">
          <div className="max-w-3xl fade-up">
            <span className="eyebrow">For The Reader</span>
            <h2 className="font-display text-3xl md:text-6xl mt-3 md:mt-4 text-[var(--ink)] leading-tight">
              Is this book for you?
            </h2>
            <p className="mt-4 md:mt-6 text-base md:text-lg text-[var(--ink)]/70 leading-relaxed">
              This book is for anyone performing well on the outside but knowing
              something is missing on the inside. Students, professionals,
              entrepreneurs, athletes, and parents - anyone navigating a complex
              world while trying to stay grounded.
            </p>
          </div>

          <div className="mt-10 md:mt-20 grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              { icon: Target, label: "Clarity", body: "Understand yourself more honestly." },
              { icon: Sparkles, label: "Discipline", body: "Build from the inside, not just the outside." },
              { icon: RefreshCw, label: "Transformation", body: "Nine principles. One life. Changed." },
            ].map((f) => (
              <div key={f.label} className="fade-up border-t border-[var(--ink)]/15 pt-6 md:pt-8">
                <f.icon size={32} className="text-[var(--crimson)]" strokeWidth={1.4} />
                <h3 className="mt-4 md:mt-6 font-condensed uppercase tracking-[0.28em] text-sm text-[var(--ink)]">
                  {f.label}
                </h3>
                <p className="mt-3 font-display text-xl md:text-2xl text-[var(--ink)] leading-snug">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-[var(--crimson)] text-[var(--cream)] py-14 md:py-24">
        <div className="container-x text-center fade-up">
          <h2 className="font-display text-3xl md:text-6xl leading-tight max-w-3xl mx-auto">
            Ready to live from the inside out?
          </h2>
          <p className="mt-4 font-condensed uppercase tracking-[0.28em] text-xs md:text-sm text-[var(--cream)]/85">
            9 Principles by Samresh Kumar - coming soon
          </p>
          <Link
            to="/pre-launch"
            className="mt-6 md:mt-10 inline-flex items-center gap-3 bg-[var(--cream)] text-[var(--ink)] px-6 md:px-8 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs hover:bg-white transition-colors"
          >
            Get your copy <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
