import { CTAButton } from "@/components/CTAButton";
import { FeatureCard } from "@/components/FeatureCard";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

const scoringFeatures = [
  {
    title: "Tournament Setup",
    description:
      "Create fixtures, teams, groups, knockouts, and match schedules for academies and clubs.",
  },
  {
    title: "Rule-aware Scoring",
    description:
      "Handle scoring scenarios for badminton, football, and cricket based on international match rules.",
  },
  {
    title: "Live Match Desk",
    description:
      "Update scores quickly during live games and keep coaches, players, and organizers aligned.",
  },
  {
    title: "Results & Standings",
    description:
      "Generate standings, score summaries, match histories, and tournament result views in one place.",
  },
];

const sports = [
  ["Badminton", "Sets, points, service flow, match winners, and tournament brackets."],
  ["Football", "Goals, match time, extra time, penalties, cards, and fixture results."],
  ["Cricket", "Runs, wickets, overs, innings, targets, and match result scenarios."],
];

export default function NextuneScorePage() {
  return (
    <PageShell>
      <section className="overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f3f8ff_100%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.26em] text-[#4f5cf6]">
              Nextune Score
            </p>
            <h1 className="mt-5 text-5xl font-black tracking-tight text-[#10141d] sm:text-6xl">
              Score management software for sports academies and clubs
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#5c6678]">
              Nextune Score helps sports academies, clubs, and tournament organizers manage
              match scores, fixtures, standings, and results with simple rule-aware workflows
              for badminton, football, and cricket.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/contact">Book Demo</CTAButton>
              <CTAButton href="/pricing" variant="secondary">
                View Plans
              </CTAButton>
            </div>
          </div>
          <div className="rounded-[28px] border border-[#dfe7f3] bg-white p-5 shadow-[0_28px_80px_rgba(15,23,42,0.14)]">
            <div className="rounded-2xl bg-[#10141d] p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-[#00c6d8]">
                    Live tournament
                  </p>
                  <h2 className="mt-2 text-2xl font-black">Academy Champions Cup</h2>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">Live</span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  ["Matches", "24"],
                  ["Teams", "12"],
                  ["Sports", "3"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs font-bold text-[#b9c7dd]">{label}</p>
                    <p className="mt-2 text-3xl font-black">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {[
                ["Badminton", "Court 2", "21 - 18"],
                ["Football", "Final", "2 - 1"],
                ["Cricket", "T20", "148/6"],
              ].map(([sport, stage, score]) => (
                <div
                  key={sport}
                  className="grid grid-cols-[1fr_auto] gap-4 rounded-2xl border border-[#e8eef7] bg-[#f8fafc] p-4"
                >
                  <div>
                    <p className="font-black text-[#10141d]">{sport}</p>
                    <p className="text-sm font-semibold text-[#697386]">{stage}</p>
                  </div>
                  <p className="text-xl font-black text-[#4f5cf6]">{score}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-band bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform"
            title="Designed for fast, accurate sports scoring"
            description="Manage tournament operations without spreadsheets, scattered score sheets, or manual result tracking."
            center
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {scoringFeatures.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-band bg-[#f8fafc]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionHeading
            eyebrow="Sports coverage"
            title="Built around real match scenarios"
            description="Nextune Score supports the scoring patterns academies and clubs need most often."
          />
          <div className="grid gap-5">
            {sports.map(([sport, description]) => (
              <article
                key={sport}
                className="rounded-2xl border border-[#e4ebf5] bg-white p-6 shadow-[0_16px_42px_rgba(15,23,42,0.06)]"
              >
                <h3 className="text-2xl font-black text-[#10141d]">{sport}</h3>
                <p className="mt-3 text-base leading-7 text-[#5c6678]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-[#10141d] px-6 py-12 text-center text-white sm:px-10">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#00c6d8]">
              Coming from Nextune
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              Run tournaments with confidence
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#d9e1f2]">
              Give coaches and organizers a single platform for fixtures, live scores,
              standings, and match results.
            </p>
            <CTAButton href="/contact" className="mt-8">
              Book Demo
            </CTAButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
