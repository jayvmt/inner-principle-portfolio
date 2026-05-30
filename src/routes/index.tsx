import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowDown, Target, Sparkles, RefreshCw } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import bookHero from "@/assets/book-cover-9-principles.png";
import bookSplit from "@/assets/bdfc045d-e053-4319-b4b9-38b7f1cccd09.jpg";
import samreshAuthor from "@/assets/samresh-headshot-formal.jpg";
import bookStack from "@/assets/book-stack-leather-chair.jpg";
import booksRed from "@/assets/books-red-spine-dark.jpg";
import bookFlat from "@/assets/book-3d-beige-flat.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samresh Kumar - Author of 9 Principles" },
      { name: "description", content: "9 Principles - a modern guide to clarity, discipline and inner transformation by author and entrepreneur Samresh Kumar." },
      { property: "og:title", content: "Samresh Kumar - Author of 9 Principles" },
      { property: "og:description", content: "9 Principles - a modern guide to clarity, discipline and inner transformation." },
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
  ["Master the Art of Right Storytelling", "You become the story you tell."],
];

function HomePage() {
  useReveal();

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen bg-[var(--ink)] text-[var(--cream)] flex items-center overflow-hidden pt-24 md:pt-28 pb-12 md:pb-20">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #8B1A1A 0%, transparent 50%)" }} />
        <div className="container-x grid md:grid-cols-12 gap-8 md:gap-10 items-center relative">
          <div className="md:col-span-7">
            <div className="eyebrow text-[var(--crimson)]">A new book by Samresh Kumar</div>
            <h1 className="font-display mt-4 md:mt-6 text-[18vw] md:text-[10rem] leading-[0.85] tracking-tight">
              9 <span className="block md:inline">Principles</span>
            </h1>
            <p className="mt-4 md:mt-6 font-display italic text-lg md:text-3xl text-[var(--crimson)]">
              to live a life from the inside out.
            </p>
            <p className="mt-3 font-condensed uppercase tracking-[0.28em] text-[10px] md:text-xs text-[var(--cream)]/70">
              by Samresh Kumar
            </p>

            <div className="mt-6 md:mt-10 flex flex-wrap gap-3 md:gap-4">
              <Link
                to="/pre-launch"
                className="group inline-flex items-center gap-3 bg-[var(--crimson)] text-[var(--cream)] px-5 md:px-7 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs hover:bg-[var(--crimson-deep)] transition-colors"
              >
                Get the book <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#book-intro"
                className="inline-flex items-center gap-3 border border-[var(--cream)]/40 text-[var(--cream)] px-5 md:px-7 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs hover:border-[var(--crimson)] hover:text-[var(--crimson)] transition-colors"
              >
                Learn more <ArrowDown size={16} />
              </a>
            </div>

            <p className="mt-6 md:mt-10 max-w-md text-xs md:text-sm text-[var(--cream)]/60 italic font-display">
              "What IIT, IIM Kolkata, and entrepreneurship never put in the syllabus."
            </p>
          </div>

          <div className="md:col-span-5 relative">
            <div className="absolute -inset-8 bg-[var(--crimson)]/20 blur-3xl rounded-full glow-pulse" />
            <img
              src={bookHero}
              alt="9 Principles book cover by Samresh Kumar"
              className="relative w-full max-w-[260px] md:max-w-md mx-auto drop-shadow-2xl book-float transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* BOOK INTRO */}
      <section id="book-intro" className="bg-[var(--cream)] py-14 md:py-28">
        <div className="container-x grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="fade-up">
            <img src={bookSplit} alt="Holding 9 Principles" className="w-full aspect-[4/5] object-cover" />
          </div>
          <div className="fade-up">
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <span className="block w-12 h-px bg-[var(--crimson)]" />
              <span className="eyebrow">The Book</span>
            </div>
            <h2 className="font-display text-3xl md:text-6xl leading-[1.1] md:leading-[1.05] text-[var(--ink)]">
              A guide to living from the inside out.
            </h2>
            <div className="mt-5 md:mt-8 space-y-4 md:space-y-5 text-base text-[var(--ink)]/75 leading-relaxed">
              <p>
                For over two decades, Samresh Kumar built businesses across India,
                Vietnam, and Sri Lanka. By every external measure, he was succeeding.
                Inside, something was missing.
              </p>
              <p>
                The education from IIT and IIM Kolkata - and years at world-class consultancies -
                had prepared him brilliantly for the external game. It taught him almost
                nothing about the internal one.
              </p>
              <p>
                <span className="italic font-display text-lg text-[var(--ink)]">9 Principles</span> is the result.
                Nine timeless inner principles, lived and tested, that quietly change the
                way you work, lead, parent, and show up in the world.
              </p>
            </div>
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
            {PRINCIPLES.map(([name, tag], i) => (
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
            9 Principles by Samresh Kumar - available now
          </p>
          <Link
            to="/pre-launch"
            className="mt-6 md:mt-10 inline-flex items-center gap-3 bg-[var(--cream)] text-[var(--ink)] px-6 md:px-8 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs hover:bg-white transition-colors"
          >
            Get your copy <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* MINI ABOUT */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-14 md:py-28">
        <div className="container-x grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <img src={samreshAuthor} alt="Samresh Kumar" className="w-full aspect-[4/5] object-cover fade-up" />
          <div className="fade-up">
            <span className="eyebrow">The Author</span>
            <h2 className="font-display text-3xl md:text-6xl mt-3 md:mt-4">Samresh Kumar</h2>
            <p className="mt-4 md:mt-6 text-[var(--cream)]/70 leading-relaxed text-base md:text-lg">
              IIT &amp; IIM Kolkata alumnus. Entrepreneur and investor operating across India,
              Vietnam, and Sri Lanka for two decades. Author of <span className="italic">9 Principles</span> - his first book.
            </p>
            <Link
              to="/about"
              className="mt-6 md:mt-8 inline-flex items-center gap-2 font-condensed uppercase tracking-[0.22em] text-xs text-[var(--crimson)] border-b border-[var(--crimson)] pb-1 hover:gap-3 transition-all"
            >
              Read full story <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
