import { createFileRoute } from "@tanstack/react-router";
import { Mail, Linkedin, Facebook, Instagram, ArrowRight, MapPin } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact - Samresh Kumar" },
      { name: "description", content: "Reach Samresh Kumar - for the book, speaking opportunities, or business conversations." },
      { property: "og:title", content: "Contact - Samresh Kumar" },
      { property: "og:description", content: "Reach Samresh Kumar - for the book, speaking, or business." },
      { property: "og:url", content: "https://samreshkumar.com/contact" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact - Samresh Kumar" },
      { name: "twitter:description", content: "Reach Samresh Kumar - for the book, speaking, or business." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/18af7edb-9bb1-45e9-8d06-32011e193d99/id-preview-c41ff852--ba43378b-b192-4093-879c-766f05745d49.lovable.app-1781349420135.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/18af7edb-9bb1-45e9-8d06-32011e193d99/id-preview-c41ff852--ba43378b-b192-4093-879c-766f05745d49.lovable.app-1781349420135.png" },
    ],
    links: [{ rel: "canonical", href: "https://samreshkumar.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  useReveal();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name")?.toString() || "";
    const email = fd.get("email")?.toString() || "";
    const subject = fd.get("subject")?.toString() || "";
    const message = fd.get("message")?.toString() || "";

    const mailto = `mailto:samresh.kumar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `From: ${name} <${email}>\n\n${message}`
    )}`;

    window.location.href = mailto;
    (e.target as HTMLFormElement).reset();
    toast.success("Opening your email app", { description: "Pre-filled message ready to send." });
  };

  return (
    <>
      <Toaster />
      {/* HERO */}
      <section className="relative min-h-[55vh] md:min-h-[70vh] bg-[var(--ink)] text-[var(--cream)] flex items-center pt-24 md:pt-28 pb-10 md:pb-16">
        <div className="container-x max-w-4xl">
          <span className="eyebrow">Get in Touch</span>
          <h1 className="font-display text-5xl md:text-9xl mt-4 md:mt-6 leading-none">Let's connect.</h1>
          <div className="w-16 md:w-20 h-px bg-[var(--crimson)] mt-6 md:mt-8" />
          <p className="mt-5 md:mt-8 max-w-2xl text-base md:text-xl font-display italic text-[var(--cream)]/75">
            Whether it's about the book, a speaking opportunity, or a business conversation - reach out.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[var(--cream)] py-14 md:py-28">
        <div className="container-x grid lg:grid-cols-2 gap-10 md:gap-16">
          {/* Direct */}
          <div className="fade-up">
            <span className="eyebrow">Reach Samresh</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 md:mt-4 text-[var(--ink)]">
              Direct lines.
            </h2>

            <div className="mt-6 md:mt-10 space-y-6">
              <a href="mailto:samresh.kumar@gmail.com" className="flex items-center gap-4 md:gap-5 group">
                <span className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[var(--ink)] text-[var(--cream)] flex items-center justify-center group-hover:bg-[var(--crimson)] transition-colors shrink-0">
                  <Mail size={18} />
                </span>
                <div className="min-w-0">
                  <div className="font-condensed uppercase tracking-[0.22em] text-[10px] text-[var(--ink)]/55">Email</div>
                  <div className="font-display text-base md:text-xl text-[var(--ink)] break-all">samresh.kumar@gmail.com</div>
                </div>
              </a>
            </div>

            <div className="my-8 md:my-10 h-px bg-[var(--ink)]/15" />

            <div className="space-y-3">
              {[
                { Icon: Linkedin, label: "linkedin.com/in/samresh", href: "https://www.linkedin.com/in/samresh/" },
                { Icon: Facebook, label: "facebook.com/NinebySam", href: "https://www.facebook.com/people/NinebySam/61572011407811/" },
                { Icon: Instagram, label: "instagram.com/ninebysam", href: "https://www.instagram.com/ninebysam?igsh=MTUxMTB1NGx0Y2dyNA==" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-4 text-[var(--ink)]/75 hover:text-[var(--crimson)] transition-colors">
                  <s.Icon size={18} className="shrink-0" />
                  <span className="font-condensed uppercase tracking-[0.18em] text-xs md:text-sm break-all">{s.label}</span>
                </a>
              ))}
            </div>

          </div>

          {/* Form */}
          <div className="fade-up">
            <form onSubmit={onSubmit} className="bg-white border border-[var(--ink)]/10 p-6 md:p-10 space-y-5 md:space-y-6">
              <div>
                <label htmlFor="contact-name" className="block eyebrow mb-2">Name</label>
                <input id="contact-name" required type="text" name="name"
                  className="w-full bg-transparent border-b border-[var(--ink)]/25 py-3 focus:border-[var(--crimson)] outline-none text-[var(--ink)]" />
              </div>
              <div>
                <label htmlFor="contact-email" className="block eyebrow mb-2">Email</label>
                <input id="contact-email" required type="email" name="email"
                  className="w-full bg-transparent border-b border-[var(--ink)]/25 py-3 focus:border-[var(--crimson)] outline-none text-[var(--ink)]" />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block eyebrow mb-2">Subject</label>
                <select id="contact-subject" required name="subject" defaultValue=""
                  className="w-full bg-transparent border-b border-[var(--ink)]/25 py-3 focus:border-[var(--crimson)] outline-none text-[var(--ink)]">
                  <option value="" disabled>Select…</option>
                  <option>Book Inquiry</option>
                  <option>Speaking</option>
                  <option>Business</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="block eyebrow mb-2">Message</label>
                <textarea id="contact-message" required name="message" rows={5}
                  className="w-full bg-transparent border-b border-[var(--ink)]/25 py-3 focus:border-[var(--crimson)] outline-none text-[var(--ink)] resize-none" />
              </div>
              <button type="submit"
                className="inline-flex items-center gap-3 bg-[var(--crimson)] text-[var(--cream)] px-6 md:px-7 py-3 md:py-4 font-condensed uppercase tracking-[0.22em] text-[11px] md:text-xs hover:bg-[var(--crimson-deep)] transition-colors">
                Send message <ArrowRight size={16} />
              </button>
              <p className="text-xs italic text-[var(--ink)]/55">
                Samresh personally reads every message.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[var(--charcoal)] text-[var(--cream)] py-12 md:py-20 text-center">
        <div className="container-x">
          <MapPin size={28} className="mx-auto text-[var(--crimson)]" strokeWidth={1.4} />
          <p className="mt-5 md:mt-6 font-display text-xl md:text-4xl">Operating across India · Vietnam · Sri Lanka</p>
        </div>
      </section>

    </>
  );
}
