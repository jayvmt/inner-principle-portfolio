import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Globe, BookOpen, Briefcase, Linkedin, Facebook, Instagram } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import heroBanner from "@/assets/about-hero-banner.png";
import galleryRedTie from "@/assets/gallery-red-tie-office.png";
import galleryMountain from "@/assets/gallery-mountain-cafe.jpg";
import galleryTeam from "@/assets/gallery-team-meeting.jpg";

import galleryBw from "@/assets/gallery-bw-portrait.jpg";
import gallerySolarAwards from "@/assets/gallery-solar-awards.jpeg";
import galleryBlueSuit2 from "@/assets/gallery-blue-suit-portrait-2.jpeg";
import galleryInterviewHtv from "@/assets/gallery-interview-htv.jpg";
import gallerySolarWeek2023 from "@/assets/gallery-solar-week-2023.jpg";
import galleryGavaskar from "@/assets/gallery-gavaskar.jpg";
import gallerySolarAssetsAsia from "@/assets/gallery-solar-assets-asia.jpg";
import galleryPanelAsia from "@/assets/gallery-panel-asia.jpg";
import galleryLeadership2024 from "@/assets/gallery-leadership-2024.jpg";
import galleryCricketLegends from "@/assets/gallery-cricket-legends.jpg";
import galleryUnclesRestaurant from "@/assets/gallery-uncles-restaurant.jpg";
import galleryWasimAkram from "@/assets/gallery-wasim-akram.jpg";
import galleryFriendsMalaysia from "@/assets/gallery-friends-malaysia.jpg";
import galleryVinaCapitalKeynote from "@/assets/gallery-vinacapital-keynote.jpg";
import galleryVietnamPanel from "@/assets/gallery-vietnam-panel.jpg";
import bookSplit from "@/assets/bdfc045d-e053-4319-b4b9-38b7f1cccd09.jpg";
import storyPortrait from "@/assets/samresh-story-portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About - Samresh Kumar" },
      { name: "description", content: "Author of 9 Principles. IIT & IIM Kolkata alumnus. Entrepreneur and investor across India, Vietnam, and Sri Lanka." },
      { property: "og:title", content: "About - Samresh Kumar" },
      { property: "og:description", content: "Author of 9 Principles. IIT & IIM Kolkata alumnus. Entrepreneur across India, Vietnam, and Sri Lanka." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  useReveal();
  return (
    <>
      {/* HERO */}
      <section className="relative bg-[var(--cream)] pt-20 md:pt-28 pb-10 md:pb-16">
        <div className="container-x">
          <div className="text-center mb-6 md:mb-10 fade-up">
            <span className="eyebrow">PortFolio</span>
            <h1 className="font-display text-3xl md:text-6xl mt-3 text-[var(--ink)] tracking-tight">
              Samresh <span className="italic text-[var(--crimson)]">Kumar</span>
            </h1>
            <div className="mx-auto mt-4 h-px w-24 bg-[var(--crimson)]" />
          </div>
          <figure className="relative w-full border border-[var(--ink)]/10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] overflow-hidden bg-white group">
            <img
              src={heroBanner}
              alt="Samresh Kumar - Author & Entrepreneur"
              className="w-full h-auto block ken-burns transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </figure>
          <p className="mt-6 md:mt-8 text-center font-display italic text-lg md:text-2xl text-[var(--ink)]/70 max-w-2xl mx-auto">
            9 Principles | to live a life inside out
          </p>
        </div>
      </section>


      {/* THE STORY */}
      <section className="bg-[var(--cream)] py-14 md:py-28">
        <div className="container-x grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div>
            <span className="eyebrow fade-up">The Story</span>
            <h2 className="fade-up font-display text-3xl md:text-6xl lg:text-7xl mt-3 md:mt-4 leading-[1.1] md:leading-[1.05] text-[var(--ink)]">
              Built for the outside.<br/>
              <span className="italic text-[var(--crimson)]">Searching inside.</span>
            </h2>
            <div className="mt-6 md:mt-12 space-y-5 md:space-y-7 text-base md:text-lg text-[var(--ink)]/75 leading-relaxed">

              <p className="fade-up">
                Samresh Kumar has spent the better part of two decades building businesses,
                leading teams, and living at full speed across India, Vietnam, and beyond.
                An IIT-trained engineer with an MBA from IIM Kolkata, he went on to work at
                world-class consultancies and build companies across three countries.
              </p>
              <p className="fade-up">
                On the outside, by almost every measure, he was succeeding. On the inside,
                something was off. He realised, slowly and then all at once, that his
                elite education had prepared him brilliantly for the external game - and
                taught him almost nothing about the internal one.
              </p>
              <p className="fade-up">
                The result of years of honest self-examination, trial, error, and reflection
                is <span className="italic font-display">9 Principles</span> - a book he describes
                not as theory, but as a lived account of nine inner principles he has tested,
                refined, and continues to practise every day.
              </p>
              <p className="fade-up">
                Today, Samresh splits his time between his business ventures in Vietnam and
                Sri Lanka, writing, and working on ideas that bridge Eastern wisdom with
                the language of high performance.
              </p>
            </div>
          </div>
          <div className="fade-up md:order-last">
            <div className="relative overflow-hidden rounded-2xl shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] group">
              <img
                src={storyPortrait}
                alt="Samresh Kumar portrait"
                className="w-full h-auto aspect-square object-cover ken-burns transition-transform duration-700 group-hover:scale-[1.05]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-10 md:py-20">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
          {[
            { icon: GraduationCap, label: "IIT Delhi", sub: "Engineering" },
            { icon: GraduationCap, label: "IIM Kolkata", sub: "MBA" },
            { icon: Globe, label: "3 Countries", sub: "India · Vietnam · Sri Lanka" },
            { icon: BookOpen, label: "1 Book", sub: "9 Principles" },
          ].map((c) => (
            <div key={c.label} className="bg-[var(--ink)] p-5 md:p-8 text-center">
              <c.icon size={24} className="mx-auto text-[var(--crimson)] md:hidden" strokeWidth={1.4} />
              <c.icon size={28} className="mx-auto text-[var(--crimson)] hidden md:block" strokeWidth={1.4} />
              <div className="mt-3 md:mt-4 font-display text-lg md:text-2xl">{c.label}</div>
              <div className="mt-1 font-condensed uppercase tracking-[0.2em] text-[9px] md:text-[10px] text-[var(--cream)]/60">
                {c.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-[var(--cream)] py-14 md:py-28">
        <div className="container-x">
          <span className="eyebrow fade-up">In Frame</span>
          <h2 className="fade-up font-display text-3xl md:text-6xl mt-3 md:mt-4 text-[var(--ink)]">
            Moments &amp; milestones.
          </h2>
          <div className="mt-8 md:mt-16 grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
            {[
              { type: "image", src: galleryRedTie, alt: "Samresh Kumar at office in red tie" },
              { type: "image", src: galleryBw, alt: "Black and white portrait of Samresh Kumar" },
              { type: "image", src: galleryTeam, alt: "Samresh Kumar with his team" },
              { type: "image", src: galleryMountain, alt: "Samresh Kumar at mountain cafe in Vietnam" },
              { type: "image", src: gallerySolarAwards, alt: "Samresh Kumar at Solar Assets Asia awards" },
              { type: "image", src: galleryBlueSuit2, alt: "Samresh Kumar formal portrait in blue suit" },
              { type: "image", src: galleryInterviewHtv, alt: "Samresh Kumar HTV interview" },
              { type: "image", src: gallerySolarWeek2023, alt: "Samresh Kumar at Solar Week Vietnam 2023 Leadership Awards" },
              { type: "image", src: galleryGavaskar, alt: "Samresh Kumar with Sunil Gavaskar" },
              { type: "image", src: gallerySolarAssetsAsia, alt: "Samresh Kumar receiving Solar Assets Asia 2024 award" },
              { type: "image", src: galleryPanelAsia, alt: "Samresh Kumar on Solar Assets Asia 2024 panel" },
              { type: "image", src: galleryLeadership2024, alt: "Samresh Kumar at Solar Quarter Leadership Awards 2024" },
              { type: "image", src: galleryCricketLegends, alt: "Samresh Kumar with cricket legends" },
              { type: "image", src: galleryUnclesRestaurant, alt: "Samresh Kumar in Sri Lanka" },
              { type: "image", src: galleryWasimAkram, alt: "Samresh Kumar with Wasim Akram and Waqar Younis" },
              { type: "image", src: galleryFriendsMalaysia, alt: "Samresh Kumar with friends in Malaysia" },
              { type: "image", src: galleryVinaCapitalKeynote, alt: "Samresh Kumar keynote on Renewable Energy in Vietnam at VinaCapital" },
              { type: "image", src: galleryVietnamPanel, alt: "Samresh Kumar on Vietnam solar energy panel" },
            ].map((item, i) => (
              <div key={i} className="overflow-hidden bg-[var(--ink)] aspect-[4/3] fade-up">
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    aria-label={item.alt}
                    className="w-full h-full object-cover block"
                    muted
                    loop
                    playsInline
                    autoPlay
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover block ken-burns transition-transform duration-700 hover:scale-110"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENTREPRENEUR */}
      <section className="bg-[var(--charcoal)] text-[var(--cream)] py-14 md:py-28">
        <div className="container-x grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="fade-up">
            <span className="eyebrow">The Entrepreneur</span>
            <h2 className="font-display text-3xl md:text-6xl mt-3 md:mt-4 leading-tight">
              Two decades. Three countries. <span className="italic text-[var(--crimson)]">One clear vision.</span>
            </h2>
            <p className="mt-5 md:mt-8 text-[var(--cream)]/75 leading-relaxed text-base md:text-lg">
              Beyond the book, Samresh is an active entrepreneur and investor. He has
              built and led businesses in the energy, technology, and consulting sectors
              across India, Vietnam, and Sri Lanka. His work has been recognised at
              industry events including the Solar Assets Asia conference, where his
              company received recognition for contributions to clean energy development
              in Southeast Asia.
            </p>
            <div className="mt-6 md:mt-8 inline-flex items-center gap-3 font-condensed uppercase tracking-[0.22em] text-[10px] md:text-xs text-[var(--cream)]/60">
              <Briefcase size={14} className="text-[var(--crimson)]" /> Energy · Technology · Consulting
            </div>
          </div>
          <img src={bookSplit} alt="9 Principles" className="w-full aspect-[4/5] object-cover fade-up" />
        </div>
      </section>

      {/* SOCIAL */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-12 md:py-24 text-center">
        <div className="container-x fade-up">
          <span className="eyebrow">Stay Connected</span>
          <h2 className="font-display text-2xl md:text-5xl mt-3 md:mt-4">Follow the journey</h2>
          <div className="mt-6 md:mt-10 flex justify-center gap-4 md:gap-6">

            {[
              { href: "https://www.linkedin.com/in/samresh/", Icon: Linkedin, label: "LinkedIn" },
              { href: "https://www.facebook.com/people/NinebySam/61572011407811/", Icon: Facebook, label: "Facebook" },
              { href: "https://www.instagram.com/ninebysam?igsh=MTUxMTB1NGx0Y2dyNA==", Icon: Instagram, label: "Instagram" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-14 h-14 rounded-full border border-[var(--cream)]/30 flex items-center justify-center hover:bg-[var(--crimson)] hover:border-[var(--crimson)] transition-colors"
              >
                <s.Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
