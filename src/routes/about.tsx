import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Globe, BookOpen, Briefcase, Linkedin, Facebook, Instagram } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import heroBanner from "@/assets/about-hero-banner.png";
import galleryRedTie from "@/assets/gallery-red-tie-office.png";
import galleryMountain from "@/assets/gallery-mountain-cafe.jpg";
import galleryTeam from "@/assets/gallery-team-meeting.jpg";

import galleryBw from "@/assets/gallery-bw-portrait.jpg";
import gallerySolarAwards from "@/assets/gallery-solar-awards.jpeg";
import galleryBlueSuit2 from "@/assets/iit-delhi-alumni.jpg.asset.json";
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
import galleryIitDining from "@/assets/iit-dining-hall.jpg.asset.json";
import galleryIitClass2000 from "@/assets/iit-class-2000.jpg.asset.json";
import galleryIitAlumniGroup from "@/assets/iit-alumni-group.jpg.asset.json";
import bookSplit from "@/assets/bdfc045d-e053-4319-b4b9-38b7f1cccd09.jpg";
import storyPortrait from "@/assets/samresh-story-portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "The Journey - Samresh Kumar" },
      { name: "description", content: "Writer of 9 Principles. IIT & IIM Kolkata alumnus. Entrepreneur and investor across India, Vietnam, and Sri Lanka." },
      { property: "og:title", content: "The Journey - Samresh Kumar" },
      { property: "og:description", content: "Writer of 9 Principles. IIT & IIM Kolkata alumnus. Entrepreneur across India, Vietnam, and Sri Lanka." },
      { property: "og:url", content: "https://samreshkumar.com/about" },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "The Journey - Samresh Kumar" },
      { name: "twitter:description", content: "Writer of 9 Principles. Entrepreneur across India, Vietnam, and Sri Lanka." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/18af7edb-9bb1-45e9-8d06-32011e193d99/id-preview-c41ff852--ba43378b-b192-4093-879c-766f05745d49.lovable.app-1781349420135.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/18af7edb-9bb1-45e9-8d06-32011e193d99/id-preview-c41ff852--ba43378b-b192-4093-879c-766f05745d49.lovable.app-1781349420135.png" },
    ],
    links: [{ rel: "canonical", href: "https://samreshkumar.com/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Samresh Kumar",
          url: "https://samreshkumar.com",
          image: "https://samreshkumar.com/assets/samresh-story-portrait.jpg",
          jobTitle: "Writer, Entrepreneur & Investor",
          description:
            "Writer of 9 Principles. IIT Delhi and IIM Calcutta alumnus. Founder & CEO of Mega Energy. Previously Founder of SkyX Solar, Managing Director at VinaCapital, and EVP at Masan Group.",
          alumniOf: [
            { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology, Delhi" },
            { "@type": "CollegeOrUniversity", name: "Indian Institute of Management, Calcutta" },
          ],
          worksFor: {
            "@type": "Organization",
            name: "Mega Energy",
          },
          nationality: "Indian",
          knowsAbout: [
            "Private Equity",
            "Renewable Energy",
            "Entrepreneurship",
            "Corporate Governance",
            "Personal Growth",
            "Inner Transformation",
          ],
          award: ["Solar CEO of the Year", "Master Entrepreneur Award"],
          sameAs: [
            "https://www.linkedin.com/in/samreshkumar/",
          ],
        }),
      },
    ],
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
            <span className="eyebrow">The Journey</span>
            <h1 className="font-display text-3xl md:text-6xl mt-3 text-[var(--ink)] tracking-tight">
              Samresh <span className="italic text-[var(--crimson)]">Kumar</span>
              <span className="sr-only"> — The Journey of a Writer, Entrepreneur and Investor</span>
            </h1>
            <div className="mx-auto mt-4 h-px w-24 bg-[var(--crimson)]" />
          </div>
          <figure className="relative w-full border border-[var(--ink)]/10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] overflow-hidden bg-white group">
            <img
              src={heroBanner}
              alt="Samresh Kumar - Writer & Entrepreneur"
              className="w-full h-auto block ken-burns transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </figure>
          <p className="mt-6 md:mt-8 text-center font-display italic text-lg md:text-2xl text-[var(--ink)]/70 max-w-2xl mx-auto">
            9 Principles | to live a life from the inside out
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

      {/* EXECUTIVE SUMMARY */}
      <section className="bg-white py-14 md:py-28 border-y border-[var(--ink)]/10">
        <div className="container-x max-w-5xl mx-auto">
          <div className="text-center fade-up mb-10 md:mb-16">
            <span className="eyebrow">Executive Summary</span>
            <h2 className="font-display text-3xl md:text-6xl mt-3 md:mt-4 text-[var(--ink)] tracking-tight">
              The <span className="italic text-[var(--crimson)]">Business Builder.</span>
            </h2>
            <div className="mx-auto mt-6 h-px w-16 bg-[var(--crimson)]" />
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[var(--ink)]/10 border border-[var(--ink)]/10 mb-12 md:mb-16 fade-up">
            {[
              { label: "Functional Expertise", body: "P&L Mgmt · Private Equity + M&A · Capital Raising · Strategy · BD · Finance · Operations" },
              { label: "Sectoral Experience", body: "Renewable Energy · F&B · Agri · Retail · Healthcare · Technology" },
              { label: "Geographies", body: "Vietnam · SE Asia · India · UK · USA · Singapore" },
            ].map((c) => (
              <div key={c.label} className="bg-white p-6 md:p-8">
                <div className="font-condensed uppercase tracking-[0.22em] text-[10px] text-[var(--crimson)]">{c.label}</div>
                <p className="mt-3 text-sm md:text-base text-[var(--ink)]/75 leading-relaxed font-light">{c.body}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6 text-base md:text-lg text-[var(--ink)]/75 leading-relaxed font-light">
            <p className="fade-up">
              Samresh Kumar is a passionate <span className="text-[var(--ink)] font-medium">business builder</span>, CEO and an astute <span className="text-[var(--ink)] font-medium">private equity investor</span>. Leveraging his diverse and deep global experience in multi-billion-dollar companies, investment funds and ultra-high-growth companies, he shapes the vision of an organization and then achieves it through ruthless and people-centric execution. He has built and helped build multiple successful businesses across sectors and countries. He has structured, negotiated and closed <span className="text-[var(--ink)] font-medium">over 300 transactions</span>, invested <span className="text-[var(--ink)] font-medium">more than USD 2.0 billion</span>, and raised <span className="text-[var(--ink)] font-medium">over USD 1.5 billion</span> in equity and debt capital.
            </p>
            <p className="fade-up">
              He currently is the founder and CEO of <span className="text-[var(--ink)] font-medium">Mega Energy</span>, which has formed an exclusive JV with August Energy in Vietnam for an Energy-as-a-Service business. Previously, he built and exited as the Founder, Chairman and CEO of <span className="text-[var(--ink)] font-medium">SkyX Solar</span> — a solar developer and investor focused in Vietnam, scaling it from scratch into one of the leading renewable energy players with over 100 MWp under operation, and raising ~USD 100 million from VinaCapital and EDF Renewables.
            </p>
            <p className="fade-up">
              As Managing Director at <span className="text-[var(--ink)] font-medium">VinaCapital</span>, a USD 3.5 billion diversified investments management group, he led private equity and platform development for its principal investments arm and set up its long-term energy investment platform. Earlier, as Executive Vice-President at <span className="text-[var(--ink)] font-medium">Masan Group</span> in Vietnam, he transformed the company from promoter-driven to a professionally managed listed conglomerate, growing it from USD 600 million to USD 3.5 billion in value in four years.
            </p>
            <p className="fade-up">
              Earlier, Samresh was a core member of the private equity and business-building team at <span className="text-[var(--ink)] font-medium">SUN Group</span> (a USD 2 billion PE group across India, Russia and the UK), instrumental in building a global billion-dollar oil & gas company from inception. He also founded and managed an investment bank in India, and began his career as a management consultant with <span className="text-[var(--ink)] font-medium">Accenture</span> (formerly Andersen Consulting).
            </p>
            <p className="fade-up">
              A strong proponent of good corporate governance, Samresh is one of the few <span className="text-[var(--ink)] font-medium">officially certified independent directors in Vietnam</span>. His current and past board directorships span Vietnamese, Indian and Sri Lankan companies including Gene Solutions, Ambeon Group and MIT. He has been recognised with multiple honours including <span className="text-[var(--crimson)] font-medium">Solar CEO of the Year</span> and the <span className="text-[var(--crimson)] font-medium">Master Entrepreneur Award</span>.
            </p>
            <p className="fade-up">
              Samresh holds an MBA from IIM Calcutta and a B.Tech from IIT Delhi, both with academic distinctions. He has lived and worked across Vietnam, Singapore, India, UK, USA, Russia, Sri Lanka and the Middle East, and is an active speaker, having addressed over 50 conferences in recent years. Beyond building businesses, he is passionate about sports and serving the under-privileged.
            </p>
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-10 md:py-20">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
          {[
            { icon: GraduationCap, label: "IIT Delhi", sub: "Engineering" },
            { icon: GraduationCap, label: "IIM Kolkata", sub: "MBA" },
            { icon: Globe, label: "5 Countries", sub: <>India · Vietnam · <br/>Sri Lanka · US · UK</> },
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
              { type: "image", src: galleryBlueSuit2.url, alt: "Samresh Kumar with IIT Delhi alumni" },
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
              { type: "image", src: galleryIitClass2000.url, alt: "Samresh Kumar at IIT Delhi Class of 2000 reunion" },
              { type: "image", src: galleryIitAlumniGroup.url, alt: "Samresh Kumar with IIT Delhi alumni group" },
              { type: "image", src: galleryIitDining.url, alt: "Samresh Kumar at IIT Delhi dining hall reunion" },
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
