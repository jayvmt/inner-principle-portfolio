import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  Shield,
  Compass,
  Heart,
  Sprout,
  BookOpen,
  Bell,
  Users,
  Linkedin,
  Facebook,
  Instagram,
  Quote,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";

import bookHero from "@/assets/book-held-both-hands.jpg";
import bookHeld from "@/assets/book-held-one-hand.jpg";
import bookStanding from "@/assets/promo-built-for-more.jpg";
import bookFlat from "@/assets/book-on-chair.jpg";
import bookStack from "@/assets/book-stack-spines.jpg";
import booksRed from "@/assets/promo-within-you.jpg";
import samreshAuthor from "@/assets/samresh-headshot-formal.jpg";
import promoMastered from "@/assets/promo-mastered-outside.jpg";
import promo20Years from "@/assets/promo-20-years.jpg";
import promoEducation from "@/assets/promo-education.jpg";
import promoInnerGame from "@/assets/promo-inner-game.jpg";

export const Route = createFileRoute("/pre-launch")({
  head: () => ({
    meta: [
      { title: "9 Principles by Samresh Kumar — Join the Early Reader List" },
      {
        name: "description",
        content:
          "Reserve your spot for the launch of 9 Principles — a transformative guide to clarity, purpose, resilience and fulfillment from within. Join the Early Reader List.",
      },
      { property: "og:title", content: "9 Principles by Samresh Kumar — Join the Early Reader List" },
      {
        property: "og:description",
        content:
          "A transformative guide to discovering clarity, purpose, resilience, and fulfillment from within. Join the Early Reader List.",
      },
      { property: "og:type", content: "book" },
      { property: "og:url", content: "https://inner-principle-portfolio.lovable.app/pre-launch" },
    ],
    links: [{ rel: "canonical", href: "https://inner-principle-portfolio.lovable.app/pre-launch" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Book",
          name: "9 Principles – To Live a Life From Inside Out",
          author: { "@type": "Person", name: "Samresh Kumar" },
          bookFormat: "https://schema.org/Hardcover",
          inLanguage: "en",
          description:
            "A transformative guide to discovering clarity, purpose, resilience, and fulfillment from within.",
        }),
      },
    ],
  }),
  component: PreLaunchPage,
});

const WHY_THIS_BOOK = [
  { icon: Heart, title: "Discover lasting inner fulfillment", body: "Move beyond fleeting wins and root your life in something deeper." },
  { icon: Shield, title: "Build resilience during challenges", body: "Stay grounded and clear-headed when life pulls you in every direction." },
  { icon: Compass, title: "Align actions with your values", body: "Make decisions you're proud of — at work, at home, and within." },
  { icon: Sprout, title: "Develop a purpose-driven life", body: "Translate inner clarity into a life that genuinely means something." },
  { icon: Sparkles, title: "Create meaningful personal growth", body: "A framework for becoming the person you want to be — quietly, daily." },
  { icon: BookOpen, title: "Practical principles for everyday living", body: "Real tools you can apply this week, not abstract theory." },
];

const READER_BENEFITS = [
  { icon: Sparkles, title: "Exclusive Insights", body: "Receive selected lessons and reflections before launch." },
  { icon: Bell, title: "Launch Announcements", body: "Be the first to know when the book becomes available." },
  { icon: Users, title: "Early Reader Community", body: "Join a growing community focused on meaningful personal growth." },
];

const TESTIMONIALS = [
  { quote: "Add a short, honest reaction from an early reader here once available.", name: "Early Reader", role: "Founder" },
  { quote: "A second placeholder quote that captures the calm, grounded tone of the book.", name: "Early Reader", role: "Coach" },
  { quote: "A third placeholder testimonial that speaks to lasting personal change.", name: "Early Reader", role: "Author" },
];

function PreLaunchPage() {
  useReveal();

  return (
    <div className="bg-white text-[var(--ink)]">
      {/* Minimal header — no nav, just brand wordmark */}
      <header className="absolute top-0 left-0 right-0 z-20 py-5 md:py-6">
        <div className="container-x flex items-center justify-between">
          <Link to="/" className="font-display text-lg md:text-xl tracking-wide text-[var(--ink)]">
            <span className="text-[var(--crimson)]">Samresh</span> Kumar
          </Link>
          <a
            href="#signup"
            className="hidden md:inline-flex items-center gap-2 font-condensed uppercase tracking-[0.22em] text-[11px] text-[var(--ink)]/70 hover:text-[var(--crimson)] transition-colors"
          >
            Reserve your spot <ArrowRight size={14} />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden pt-28 md:pt-32 pb-16 md:pb-28">
        {/* Subtle luxury accents */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-24 h-[420px] w-[420px] rounded-full opacity-[0.08] blur-3xl"
          style={{ background: "radial-gradient(circle, var(--crimson) 0%, transparent 60%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full opacity-[0.05] blur-3xl"
          style={{ background: "radial-gradient(circle, #c9a84c 0%, transparent 60%)" }}
        />

        <div className="container-x grid lg:grid-cols-2 gap-10 md:gap-14 items-center relative">
          {/* Book */}
          <div className="relative order-1 lg:order-1">
            <div className="absolute -inset-10 bg-[var(--crimson)]/10 blur-3xl rounded-full glow-pulse" />
            <img
              src={bookHero}
              alt="9 Principles book by Samresh Kumar"
              className="relative mx-auto w-full max-w-[320px] md:max-w-lg rounded-2xl object-cover shadow-2xl book-float"
            />
            <span className="absolute top-4 left-4 inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--cream)] px-4 py-2 font-condensed uppercase tracking-[0.28em] text-[10px] md:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--crimson)]" /> Coming Soon
            </span>
          </div>

          {/* Copy + form */}
          <div className="order-2 lg:order-2">
            <p className="eyebrow">A new book by Samresh Kumar</p>
            <h1 className="font-display mt-4 text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-[var(--ink)]">
              9 Principles
              <span className="block italic text-[var(--crimson)] mt-2 text-2xl sm:text-3xl md:text-4xl">
                To Live a Life From Inside Out
              </span>
            </h1>
            <p className="mt-5 md:mt-6 text-base md:text-lg text-[var(--ink)]/75 leading-relaxed max-w-xl">
              A transformative guide to discovering clarity, purpose, resilience, and fulfillment from within.
            </p>
            <p className="mt-3 text-sm md:text-base text-[var(--ink)]/60 leading-relaxed max-w-xl">
              Discover practical principles designed to help you create a meaningful, purpose-driven life from the inside out.
            </p>

            <div id="signup" className="mt-7 md:mt-9 max-w-md">
              <LeadCaptureForm ctaLabel="Join the Early Reader List" />
            </div>
          </div>
        </div>
      </section>

      {/* WHY THIS BOOK */}
      <section className="bg-[var(--cream)] py-16 md:py-28">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center fade-up">
            <span className="eyebrow">Why this book</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 md:mt-4 leading-tight">
              A quieter, deeper way to grow.
            </h2>
            <div className="w-12 h-px bg-[var(--crimson)] mx-auto mt-5" />
          </div>

          <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {WHY_THIS_BOOK.map((f) => (
              <div
                key={f.title}
                className="fade-up group bg-white border border-[var(--ink)]/8 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_rgba(139,26,26,0.35)] hover:border-[var(--crimson)]/30"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--crimson)]/10 text-[var(--crimson)] group-hover:bg-[var(--crimson)] group-hover:text-white transition-colors">
                  <f.icon size={20} strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-display text-xl md:text-2xl leading-snug">{f.title}</h3>
                <p className="mt-2 text-sm md:text-base text-[var(--ink)]/65 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOK PREVIEW SHOWCASE */}
      <section className="bg-white py-16 md:py-28">
        <div className="container-x">
          <div className="max-w-2xl fade-up">
            <span className="eyebrow">The book</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 md:mt-4 leading-tight">
              A Journey Worth Taking
            </h2>
            <p className="mt-4 md:mt-6 text-base md:text-lg text-[var(--ink)]/70 leading-relaxed">
              Nine timeless principles, lived and tested across two decades of building, leading, and learning —
              distilled into one quiet, practical guide.
            </p>
          </div>

          <div className="mt-10 md:mt-16 grid md:grid-cols-12 gap-4 md:gap-6">
            <div className="md:col-span-6 fade-up overflow-hidden rounded-2xl bg-[var(--cream)] aspect-[4/5]">
              <img
                src={bookHeld}
                alt="9 Principles book held in hands"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="md:col-span-6 grid grid-cols-2 gap-4 md:gap-6">
              <div className="fade-up overflow-hidden rounded-2xl bg-[var(--cream)] aspect-square col-span-2">
                <img src={bookStack} alt="Stack of 9 Principles" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="fade-up overflow-hidden rounded-2xl bg-[var(--cream)] aspect-square">
                <img src={bookStanding} alt="9 Principles standing" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="fade-up overflow-hidden rounded-2xl bg-[var(--cream)] aspect-square">
                <img src={bookFlat} alt="9 Principles flat lay" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            </div>
          </div>

          <div className="mt-10 md:mt-14 text-center fade-up">
            <a
              href="#signup"
              className="inline-flex items-center gap-3 border border-[var(--ink)] px-6 md:px-8 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--cream)] transition-colors"
            >
              Get Exclusive Updates <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* PROMO POSTERS */}
      <section className="bg-[var(--cream)] py-16 md:py-24">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center fade-up">
            <span className="eyebrow">The message</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 md:mt-4 leading-tight">
              A different kind of teaching.
            </h2>
            <div className="w-12 h-px bg-[var(--crimson)] mx-auto mt-5" />
          </div>

          <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { src: promoMastered, alt: "You've mastered the outside world — now master yourself" },
              { src: promo20Years, alt: "20 years, 3 continents, 9 lessons that changed everything" },
              { src: promoEducation, alt: "The education system taught you everything except how to live" },
              { src: promoInnerGame, alt: "Nobody teaches you the inner game — until now" },
            ].map((p) => (
              <div
                key={p.alt}
                className="fade-up overflow-hidden rounded-2xl aspect-[4/5] bg-white shadow-[0_10px_40px_-20px_rgba(13,13,13,0.25)]"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EARLY READER BENEFITS */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-16 md:py-28">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center fade-up">
            <span className="eyebrow">Early reader benefits</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 md:mt-4 leading-tight">
              What you'll receive
            </h2>
            <div className="w-12 h-px bg-[var(--crimson)] mx-auto mt-5" />
          </div>

          <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-5 md:gap-6">
            {READER_BENEFITS.map((b, i) => (
              <div
                key={b.title}
                className="fade-up relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 hover:border-[var(--crimson)]/50 hover:bg-white/[0.06] transition-colors"
              >
                <span className="absolute top-6 right-6 font-display text-3xl text-[var(--crimson)]/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--crimson)]/15 text-[var(--crimson)]">
                  <b.icon size={20} strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-display text-xl md:text-2xl">{b.title}</h3>
                <p className="mt-2 text-sm md:text-base text-[var(--cream)]/70 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 md:mt-14 text-center fade-up">
            <a
              href="#signup"
              className="inline-flex items-center gap-3 bg-[var(--crimson)] text-[var(--cream)] px-6 md:px-8 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs hover:bg-[var(--crimson-deep)] transition-colors"
            >
              Reserve Your Spot <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT THE AUTHOR */}
      <section className="bg-white py-16 md:py-28">
        <div className="container-x grid md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-5 fade-up">
            <div className="relative">
              <div className="absolute -inset-4 bg-[var(--crimson)]/10 rounded-2xl rotate-2" />
              <img
                src={samreshAuthor}
                alt="Samresh Kumar, author of 9 Principles"
                className="relative w-full aspect-[4/5] object-cover rounded-2xl"
              />
            </div>
          </div>
          <div className="md:col-span-7 fade-up">
            <span className="eyebrow">About the author</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 md:mt-4 leading-tight">
              Meet Samresh Kumar
            </h2>
            <div className="mt-5 md:mt-6 space-y-4 text-base md:text-lg text-[var(--ink)]/75 leading-relaxed">
              <p>
                Samresh Kumar is an author, entrepreneur, and investor who has spent over two decades building businesses
                across India, Vietnam, and Sri Lanka — while quietly walking a deeper, inner path.
              </p>
              <p>
                His work focuses on personal growth, life transformation, and purpose-driven living — helping readers
                discover their potential and build a life that's meaningful from the inside out.
              </p>
              <p>
                <span className="italic font-display text-[var(--ink)]">9 Principles</span> is his first book.
              </p>
            </div>

            <div className="mt-6 md:mt-8 flex gap-3">
              {[
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Instagram, href: "#", label: "Instagram" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ink)]/15 text-[var(--ink)]/70 hover:border-[var(--crimson)] hover:text-[var(--crimson)] transition-colors"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[var(--cream)] py-16 md:py-28">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center fade-up">
            <span className="eyebrow">Early voices</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 md:mt-4 leading-tight">
              What early readers are saying
            </h2>
            <div className="w-12 h-px bg-[var(--crimson)] mx-auto mt-5" />
          </div>

          <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-5 md:gap-6">
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={i}
                className="fade-up bg-white rounded-2xl p-6 md:p-8 border border-[var(--ink)]/8 shadow-[0_10px_40px_-20px_rgba(13,13,13,0.15)]"
              >
                <Quote size={28} className="text-[var(--crimson)]/60" />
                <blockquote className="mt-4 font-display italic text-lg md:text-xl text-[var(--ink)] leading-snug">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-5 pt-5 border-t border-[var(--ink)]/10">
                  <div className="font-condensed uppercase tracking-[0.22em] text-xs text-[var(--ink)]">{t.name}</div>
                  <div className="text-xs text-[var(--ink)]/55 mt-1">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[var(--ink)] text-[var(--cream)] py-16 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.1]"
          style={{ backgroundImage: "radial-gradient(circle at 80% 20%, var(--crimson) 0%, transparent 50%)" }}
        />
        <div className="container-x relative grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="fade-up">
            <span className="eyebrow text-[var(--crimson)]">Final call</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 md:mt-4 leading-tight">
              Be Among the First to Experience <span className="italic">9 Principles</span>
            </h2>
            <p className="mt-5 md:mt-6 text-base md:text-lg text-[var(--cream)]/75 leading-relaxed max-w-lg">
              Join the reader community and receive exclusive updates before launch.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img src={booksRed} alt="" aria-hidden className="h-14 w-14 object-cover rounded-full border-2 border-[var(--crimson)]/40" />
              <p className="font-condensed uppercase tracking-[0.22em] text-xs text-[var(--cream)]/70">
                Limited launch announcements · No spam, ever
              </p>
            </div>
          </div>
          <div className="fade-up rounded-2xl border border-white/15 bg-white/[0.04] p-6 md:p-8 backdrop-blur">
            <LeadCaptureForm
              ctaLabel="Notify Me When It Launches"
              variant="dark"
              trustMessage="No spam. Exclusive updates only."
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-[var(--ink)]/10">
        <div className="container-x py-10 md:py-12 flex flex-col md:flex-row gap-6 md:gap-4 items-center justify-between">
          <p className="font-condensed uppercase tracking-[0.22em] text-[11px] text-[var(--ink)]/60">
            © {new Date().getFullYear()} Samresh Kumar. All rights reserved.
          </p>
          <nav className="flex gap-6 md:gap-8 font-condensed uppercase tracking-[0.22em] text-[11px] text-[var(--ink)]/60">
            <a href="#" className="hover:text-[var(--crimson)] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--crimson)] transition-colors">Terms</a>
            <a href="#signup" className="hover:text-[var(--crimson)] transition-colors">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
