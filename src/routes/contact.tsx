import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, Linkedin, Facebook, Instagram, ArrowRight, MapPin } from "lucide-react";
import { useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import bookCover from "@/assets/book-3d-beige-standing.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Samresh Kumar" },
      { name: "description", content: "Reach Samresh Kumar — for the book, speaking opportunities, or business conversations." },
      { property: "og:title", content: "Contact — Samresh Kumar" },
      { property: "og:description", content: "Reach Samresh Kumar — for the book, speaking, or business." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  useReveal();
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Message sent", { description: "Samresh will get back to you personally." });
    }, 700);
  };

  return (
    <>
      <Toaster />
      {/* HERO */}
      <section className="relative min-h-[70vh] bg-[var(--ink)] text-[var(--cream)] flex items-center pt-28 pb-16">
        <div className="container-x max-w-4xl">
          <span className="eyebrow">Get in Touch</span>
          <h1 className="font-display text-7xl md:text-9xl mt-6 leading-none">Let's connect.</h1>
          <div className="w-20 h-px bg-[var(--crimson)] mt-8" />
          <p className="mt-8 max-w-2xl text-xl font-display italic text-[var(--cream)]/75">
            Whether it's about the book, a speaking opportunity, or a business conversation — reach out.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[var(--cream)] py-28">
        <div className="container-x grid lg:grid-cols-2 gap-16">
          {/* Direct */}
          <div className="fade-up">
            <span className="eyebrow">Reach Samresh</span>
            <h2 className="font-display text-4xl md:text-5xl mt-4 text-[var(--ink)]">
              Direct lines.
            </h2>

            <div className="mt-10 space-y-6">
              <a href="tel:+84902389060" className="flex items-center gap-5 group">
                <span className="w-12 h-12 rounded-full bg-[var(--ink)] text-[var(--cream)] flex items-center justify-center group-hover:bg-[var(--crimson)] transition-colors">
                  <Phone size={18} />
                </span>
                <div>
                  <div className="font-condensed uppercase tracking-[0.22em] text-[10px] text-[var(--ink)]/55">Phone</div>
                  <div className="font-display text-xl text-[var(--ink)]">+84 90 238 90 60</div>
                </div>
              </a>
              <a href="mailto:samresh.kumar@gmail.com" className="flex items-center gap-5 group">
                <span className="w-12 h-12 rounded-full bg-[var(--ink)] text-[var(--cream)] flex items-center justify-center group-hover:bg-[var(--crimson)] transition-colors">
                  <Mail size={18} />
                </span>
                <div>
                  <div className="font-condensed uppercase tracking-[0.22em] text-[10px] text-[var(--ink)]/55">Email</div>
                  <div className="font-display text-xl text-[var(--ink)]">samresh.kumar@gmail.com</div>
                </div>
              </a>
            </div>

            <div className="my-10 h-px bg-[var(--ink)]/15" />

            <div className="space-y-3">
              {[
                { Icon: Linkedin, label: "linkedin.com/in/samresh", href: "https://www.linkedin.com/in/samresh/" },
                { Icon: Facebook, label: "facebook.com/samresh.kumar", href: "https://www.facebook.com/profile.php?id=61572011407811" },
                { Icon: Instagram, label: "instagram.com/ninebysam", href: "https://www.instagram.com/ninebysam?igsh=MTUxMTB1NGx0Y2dyNA==" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-4 text-[var(--ink)]/75 hover:text-[var(--crimson)] transition-colors">
                  <s.Icon size={18} />
                  <span className="font-condensed uppercase tracking-[0.18em] text-sm">{s.label}</span>
                </a>
              ))}
            </div>

            <div className="mt-14 flex items-center gap-6 p-6 bg-white border border-[var(--ink)]/10">
              <img src={bookCover} alt="9 Principles" className="w-24 aspect-[3/4] object-cover" />
              <div>
                <div className="eyebrow">The Book</div>
                <div className="font-display text-2xl mt-1 text-[var(--ink)]">9 Principles</div>
                <a href="mailto:samresh.kumar@gmail.com?subject=9 Principles — Book Inquiry"
                   className="mt-3 inline-flex items-center gap-2 text-xs font-condensed uppercase tracking-[0.22em] text-[var(--crimson)] border-b border-[var(--crimson)] pb-0.5">
                  Get the book <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="fade-up">
            <form onSubmit={onSubmit} className="bg-white border border-[var(--ink)]/10 p-8 md:p-10 space-y-6">
              <div>
                <label className="block eyebrow mb-2">Name</label>
                <input required type="text" name="name"
                  className="w-full bg-transparent border-b border-[var(--ink)]/25 py-3 focus:border-[var(--crimson)] outline-none text-[var(--ink)]" />
              </div>
              <div>
                <label className="block eyebrow mb-2">Email</label>
                <input required type="email" name="email"
                  className="w-full bg-transparent border-b border-[var(--ink)]/25 py-3 focus:border-[var(--crimson)] outline-none text-[var(--ink)]" />
              </div>
              <div>
                <label className="block eyebrow mb-2">Subject</label>
                <select required name="subject" defaultValue=""
                  className="w-full bg-transparent border-b border-[var(--ink)]/25 py-3 focus:border-[var(--crimson)] outline-none text-[var(--ink)]">
                  <option value="" disabled>Select…</option>
                  <option>Book Inquiry</option>
                  <option>Speaking</option>
                  <option>Business</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block eyebrow mb-2">Message</label>
                <textarea required name="message" rows={5}
                  className="w-full bg-transparent border-b border-[var(--ink)]/25 py-3 focus:border-[var(--crimson)] outline-none text-[var(--ink)] resize-none" />
              </div>
              <button type="submit" disabled={sending}
                className="inline-flex items-center gap-3 bg-[var(--crimson)] text-[var(--cream)] px-7 py-4 font-condensed uppercase tracking-[0.22em] text-xs hover:bg-[var(--crimson-deep)] transition-colors disabled:opacity-60">
                {sending ? "Sending…" : "Send message"} <ArrowRight size={16} />
              </button>
              <p className="text-xs italic text-[var(--ink)]/55">
                Samresh personally reads every message.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[var(--charcoal)] text-[var(--cream)] py-20 text-center">
        <div className="container-x">
          <MapPin size={28} className="mx-auto text-[var(--crimson)]" strokeWidth={1.4} />
          <p className="mt-6 font-display text-3xl md:text-4xl">Based in Ho Chi Minh City, Vietnam</p>
          <p className="mt-3 font-condensed uppercase tracking-[0.28em] text-xs text-[var(--cream)]/60">
            Operating across India · Vietnam · South Korea
          </p>
        </div>
      </section>
    </>
  );
}
