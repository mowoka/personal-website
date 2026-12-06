import { SectionHeader } from "../ui/SectionHeader";
import { Card } from "../ui/Card";

const highlights = [
  {
    icon: "🚀",
    title: "Performance First",
    description:
      "I obsess over load times, bundle sizes, and Core Web Vitals so every product feels snappy and responsive.",
  },
  {
    icon: "🧩",
    title: "Clean Architecture",
    description:
      "Scalable patterns, SOLID principles, and thoughtful abstractions that make codebases a pleasure to maintain.",
  },
  {
    icon: "🎨",
    title: "Design Sensibility",
    description:
      "Bridging the gap between engineering and design — I care about both pixel precision and developer experience.",
  },
  {
    icon: "🤝",
    title: "Team Collaboration",
    description:
      "Strong communicator comfortable working across product, design, and business stakeholders.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-[var(--bg-secondary)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="About Me"
          title="Digital Systems That Drive Business Goals"
          subtitle="Great software isn't built in isolation—it’s the result of strong collaboration between clients, product teams, and developers who truly care about the end product."
        />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Bio */}
          <div className="flex flex-col gap-5">
            <p className="text-base leading-8 text-[var(--text-secondary)]">
              Accomplished Front-End Developer with 5 Years Experience dedicated
              to building scalable digital products in the Fintech, Healthcare
              and Property industries. Proficient in React, Next.js, and
              Flutter, with a strong emphasis on performance optimization and
              clean architecture. A collaborative team player experienced in
              both Scrum and Waterfall methodologies, consistently delivering
              innovative features that align with business goals and user needs.
            </p>

            {/* Quick facts */}
            <div className="mt-2 grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-5">
              {[
                { label: "Location", value: "Yogyakarta, Indonesia" },
                { label: "Experience", value: "5+ Years" },
                { label: "Availability", value: "Open to roles" },
                { label: "Focus", value: "Frontend / Full-Stack" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs font-semibold tracking-wider text-[var(--vue-green)] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <Card key={item.title}>
                <div className="flex flex-col gap-3">
                  <span className="text-2xl" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-6 text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
