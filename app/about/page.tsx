import type { Metadata } from "next";
import { Check, Quote, Target } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Sashi Shrestha",
  description: "Meet Sashi Shrestha, an AI Marketing Expert helping businesses grow with smarter digital marketing systems.",
};

const expertise = ["AI Marketing Strategy", "Meta Ads", "Lead Generation", "Funnel Strategy", "Landing Page Strategy", "Content Marketing", "Marketing Automation", "Business Growth Consultation"];

export default function About() {
  return <>
    <PageHero eyebrow="About me" title="About Sashi Shrestha" description="AI Marketing Expert helping businesses grow with smarter digital marketing systems." cta={false} />

    <section className="section">
      <div className="shell mx-auto max-w-4xl text-center">
        <SectionHeading eyebrow="My story" title="Marketing should feel clear, not complicated" align="center" />
        <div className="mx-auto mt-7 max-w-3xl space-y-5 text-base leading-8 text-[#a7abc0]">
          <p>Hi, I’m Sashi Shrestha, founder of Grow with Sashi. I help business owners use digital marketing, AI tools, automation, and conversion-focused strategies to grow their business online.</p>
          <p>My goal is to make marketing simple, strategic, and result-driven. Instead of random posting or boosting ads without a plan, I help businesses build clear marketing systems that attract the right audience, generate quality leads, and convert them into customers.</p>
        </div>
      </div>
    </section>

    <section className="border-y border-white/[.07] bg-white/[.02] py-14">
      <div className="shell grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
        <div className="grid size-14 place-items-center rounded-2xl bg-indigo-500/15 text-indigo-300"><Target /></div>
        <div><span className="eyebrow">My mission</span><h2 className="mt-4 max-w-4xl font-[family-name:var(--font-manrope)] text-2xl font-semibold leading-relaxed sm:text-3xl">To help business owners grow smarter by combining digital marketing strategy, AI tools, automation, and performance-driven campaigns.</h2></div>
      </div>
    </section>

    <section className="section">
      <div className="shell text-center">
        <SectionHeading eyebrow="Capabilities" title="My Expertise" description="A connected skill set designed to solve the full growth journey—not just one isolated channel." align="center" />
        <div className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map(x => <div key={x} className="glass card-hover flex items-center justify-center gap-3 rounded-xl p-4 text-sm font-semibold"><Check className="text-cyan-400" size={17} />{x}</div>)}
        </div>
        <div className="mt-20 overflow-hidden rounded-[2rem] border border-indigo-300/20 bg-indigo-950/40 p-8 text-center sm:p-14">
          <Quote className="mx-auto text-indigo-300" />
          <h2 className="mx-auto mt-6 max-w-4xl font-[family-name:var(--font-manrope)] text-2xl font-semibold leading-relaxed sm:text-4xl">I believe the future of marketing belongs to businesses that combine human creativity with AI-powered systems.</h2>
        </div>
      </div>
    </section>
    <CTASection title="Ready to Work Together?" description="Let’s turn your marketing ideas into a clear, practical growth system built for your business." />
  </>;
}
