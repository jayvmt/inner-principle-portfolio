import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Thoughts - Samresh Kumar" },
      { name: "description", content: "Writing from the edge of business, life, and the inner game by Samresh Kumar." },
      { property: "og:title", content: "Thoughts - Samresh Kumar" },
      { property: "og:description", content: "Writing from the edge of business, life, and the inner game." },
      { property: "og:url", content: "https://samreshkumar.com/blog" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Thoughts - Samresh Kumar" },
      { name: "twitter:description", content: "Writing from the edge of business, life, and the inner game." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/18af7edb-9bb1-45e9-8d06-32011e193d99/id-preview-c41ff852--ba43378b-b192-4093-879c-766f05745d49.lovable.app-1781349420135.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/18af7edb-9bb1-45e9-8d06-32011e193d99/id-preview-c41ff852--ba43378b-b192-4093-879c-766f05745d49.lovable.app-1781349420135.png" },
    ],
    links: [{ rel: "canonical", href: "https://samreshkumar.com/blog" }],
  }),
  component: BlogPage,
});

const POSTS = [
  { title: "Control the Controllables", preview: "One of the 9 Principles, in practice.", url: "https://www.linkedin.com/posts/samresh_ame-control-the-co-activity-7442449253198823425-lOLc", tag: "Principles" },
  { title: "August Mega Energy - A New Chapter", preview: "Big news from the energy sector.", url: "https://www.linkedin.com/posts/samresh_august-mega-energy-press-release-activity-7437102834493505536-odGb", tag: "Business" },
  { title: "What Wasim Akram & Waqar Younis Taught Me", preview: "Cricket. Leadership. Life lessons.", url: "https://www.linkedin.com/posts/samresh_wasimakram-waqaryounis-cricket-activity-7433827246328565760-t6mQ", tag: "Leadership" },
  { title: "India and the Noise", preview: "On clarity in a world that never stops talking.", url: "https://www.linkedin.com/posts/samresh_india-noise-activity-7432261181685288961-v0gK", tag: "Reflection" },
  { title: "Courtney Walsh: The Quiet Giant of Leadership", preview: "What cricket's greatest teach us about character.", url: "https://www.linkedin.com/posts/samresh_courtneywalsh-cricket-leadership-activity-7430869467301179392-Rzjn", tag: "Leadership" },
  { title: "Saving Lives with Solar", preview: "How clean energy is changing Southeast Asia.", url: "https://www.linkedin.com/posts/samresh_saving-lives-solar-activity-7426839132389384192-Ty45", tag: "Energy" },
  { title: "Vietnam and the Solar Revolution", preview: "On the ground in one of Asia's fastest-moving energy markets.", url: "https://www.linkedin.com/posts/samresh_vietnam-solar-activity-7424682890929598465-u7i6", tag: "Energy" },
  { title: "What IIT Taught Me - and What It Didn't", preview: "The gap between elite education and inner readiness.", url: "https://www.linkedin.com/posts/samresh_iitdelhi-iitdalumni-iit-activity-7411088696931942400-vpem", tag: "Reflection" },
  { title: "A Conversation at the Taj, Colaba", preview: "Some of the best lessons come unannounced.", url: "https://www.linkedin.com/posts/samresh_i-was-at-the-colaba-taj-coffee-shop-at-1-activity-7382320168640835584-ODU8", tag: "Story" },
  { title: "Follow the Process", preview: "The principle that changed everything.", url: "https://www.linkedin.com/posts/samresh_followtheprocess-principles-activity-7379268507978559488-AP1L", tag: "Principles" },
  { title: "Christmas, Gratitude & Wasim Akram", preview: "An unexpected reflection on being grateful.", url: "https://www.linkedin.com/posts/samresh_christmas-gratitude-wasimakram-activity-7277252575802863616-Lbcr", tag: "Reflection" },
  { title: "Forbes Vietnam: Clean Energy in Focus", preview: "Featured in one of Southeast Asia's leading publications.", url: "https://www.linkedin.com/posts/samresh_forbesvietnam-nangluong-cleanenergy-activity-7234483346997731328-cBPd", tag: "Feature" },
  { title: "One World, One Family - Life Lessons from Cricket", preview: "The sport that keeps teaching.", url: "https://www.linkedin.com/posts/samresh_oneworldonefamily-cricket-lifelessions-activity-7164517392222502912-Ekw2", tag: "Reflection" },
  { title: "Alternative Energy & the Cleantech Future", preview: "Why sustainability is the business of our time.", url: "https://www.linkedin.com/posts/samresh_alternativeenergy-sustainability-cleantech-activity-7117390220701929472-lc2g", tag: "Energy" },
];

function BlogPage() {
  useReveal();
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[55vh] md:min-h-[70vh] bg-[var(--ink)] text-[var(--cream)] flex items-center pt-24 md:pt-28 pb-10 md:pb-16">
        <div className="container-x max-w-4xl">
          <span className="eyebrow">Journal</span>
          <h1 className="font-display text-5xl md:text-9xl mt-4 md:mt-6 leading-none">Thoughts.</h1>
          <div className="w-16 md:w-20 h-px bg-[var(--crimson)] mt-6 md:mt-8" />
          <p className="mt-5 md:mt-8 max-w-2xl text-base md:text-2xl font-display italic text-[var(--cream)]/75">
            Writing from the edge of business, life, and the inner game.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="bg-[var(--cream)] py-12 md:py-24">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {POSTS.map((p) => (
            <a
              key={p.url}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group fade-up bg-white border border-[var(--ink)]/10 p-6 md:p-8 flex flex-col hover-lift hover:border-[var(--crimson)] hover:shadow-[0_20px_60px_-20px_rgba(139,26,26,0.25)] relative overflow-hidden"
            >
              <span className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--crimson)] group-hover:h-2 transition-all" />
              <div className="flex items-center justify-between mt-2">
                <span className="font-condensed uppercase tracking-[0.22em] text-[10px] text-[var(--crimson)]">
                  Read on LinkedIn
                </span>
                <span className="font-condensed uppercase tracking-[0.22em] text-[10px] text-[var(--ink)]/40">
                  {p.tag}
                </span>
              </div>
              <h2 className="mt-5 md:mt-6 font-display text-xl md:text-2xl text-[var(--ink)] leading-snug">{p.title}</h2>
              <p className="mt-3 text-sm text-[var(--ink)]/65 leading-relaxed flex-1">{p.preview}</p>
              <div className="mt-6 md:mt-8 flex items-center justify-between border-t border-[var(--ink)]/10 pt-4 md:pt-5">
                <span className="font-condensed uppercase tracking-[0.22em] text-[11px] text-[var(--ink)]/70">
                  Samresh Kumar
                </span>
                <ArrowUpRight size={18} className="text-[var(--crimson)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </section>

    </>
  );
}
