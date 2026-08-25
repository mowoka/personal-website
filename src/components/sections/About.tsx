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
    <section
      id="about"
      className="py-24 bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="About Me"
          title="Building great software is a craft"
          subtitle="I believe the best products come from engineers who care deeply about both the technical and human sides of software."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <div className="flex flex-col gap-5">
            <p className="text-base leading-8 text-[var(--text-secondary)]">
              Hey! I&apos;m Alex, a full-stack software engineer based in San Francisco with
              5 years of experience building products used by thousands of people every day.
            </p>
            <p className="text-base leading-8 text-[var(--text-secondary)]">
              My journey started with a CS degree, evolved through multiple startups,
              and now focuses on React ecosystems, Node.js APIs, and cloud-native
              architectures. I thrive in fast-paced environments where quality and
              velocity both matter.
            </p>
            <p className="text-base leading-8 text-[var(--text-secondary)]">
              When I&apos;m not in the code, you&apos;ll find me hiking trails, experimenting with
              3D printing, or contributing to open-source projects that spark my curiosity.
            </p>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-4 mt-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-5">
              {[
                { label: "Location", value: "San Francisco, CA" },
                { label: "Experience", value: "5 Years" },
                { label: "Availability", value: "Open to roles" },
                { label: "Focus", value: "Full-Stack / Frontend" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--vue-green)]">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium mt-0.5 text-[var(--text-primary)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item) => (
              <Card key={item.title}>
                <div className="flex flex-col gap-3">
                  <span className="text-2xl" aria-hidden="true">{item.icon}</span>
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
