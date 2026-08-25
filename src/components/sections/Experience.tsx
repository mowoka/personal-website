import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  stack: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Senior Software Engineer",
    company: "Stripe",
    period: "2023 – Present",
    location: "San Francisco, CA",
    type: "Full-time",
    description:
      "Lead engineer on the Payments Core team, owning critical checkout flows processed by millions of users daily.",
    achievements: [
      "Reduced checkout latency by 38% through edge-rendering and API batching",
      "Led migration of legacy PHP services to Node.js microservices, cutting p99 response time in half",
      "Mentored 3 junior engineers and defined frontend architecture guidelines adopted org-wide",
      "Shipped real-time fraud detection UI that reduced manual review load by 25%",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "gRPC", "AWS"],
  },
  {
    role: "Software Engineer",
    company: "Vercel",
    period: "2021 – 2023",
    location: "Remote",
    type: "Full-time",
    description:
      "Worked on developer experience tooling and the Next.js deployment platform dashboard.",
    achievements: [
      "Built the analytics dashboard from scratch, now used by 200K+ projects",
      "Improved build pipeline performance by 22% via incremental compilation strategies",
      "Contributed 15+ PRs to the open-source Next.js repository",
      "Designed the component library that standardized UI across 4 product teams",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Rust", "Turborepo"],
  },
  {
    role: "Software Engineer",
    company: "Notion",
    period: "2020 – 2021",
    location: "San Francisco, CA",
    type: "Full-time",
    description:
      "Full-stack engineer on the collaboration and real-time sync team.",
    achievements: [
      "Implemented operational transforms for conflict-free concurrent editing",
      "Reduced WebSocket reconnection failure rate by 60% with exponential backoff strategies",
      "Built public API SDKs used by 5,000+ third-party integrations",
    ],
    stack: ["React", "TypeScript", "Go", "CRDTs", "WebSockets", "Redis"],
  },
  {
    role: "Junior Software Engineer",
    company: "Acme Corp",
    period: "2019 – 2020",
    location: "New York, NY",
    type: "Full-time",
    description:
      "First engineering role out of university. Worked across the full stack on an e-commerce platform.",
    achievements: [
      "Rebuilt product listing pages with server-side rendering, improving SEO rank by 40%",
      "Integrated payment gateway reducing checkout abandonment by 12%",
      "Wrote comprehensive unit & integration test suite, reaching 80% code coverage",
    ],
    stack: ["Vue.js", "Node.js", "MySQL", "Docker", "Stripe API"],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Work History"
          title="Where I've worked"
          subtitle="5 years spanning startups to hyper-growth tech companies."
        />

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px hidden md:block bg-[var(--border-color)]" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <div
                key={exp.company + exp.role}
                className="relative md:pl-16 animate-[fadeInUp_0.6s_ease_forwards]"
                /* animationDelay is dynamic — must stay inline */
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-3.5 top-6 hidden md:flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--vue-green)] ${
                    i === 0
                      ? "bg-[var(--vue-green)]"
                      : "bg-[var(--bg-secondary)]"
                  }`}
                >
                  {i === 0 && <div className="h-2 w-2 rounded-full bg-white" />}
                </div>

                {/* Card */}
                <div
                  className={`rounded-2xl border p-6 bg-[var(--bg-card)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                    i === 0
                      ? "border-[var(--vue-green)] shadow-[var(--shadow-accent)]"
                      : "border-[var(--border-color)] shadow-[var(--shadow-sm)]"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold mt-0.5 text-[var(--vue-green)]">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="accent">{exp.period}</Badge>
                      <Badge variant="default">{exp.location}</Badge>
                    </div>
                  </div>

                  <p className="text-sm leading-7 mb-4 text-[var(--text-secondary)]">
                    {exp.description}
                  </p>

                  <ul className="flex flex-col gap-2 mb-4">
                    {exp.achievements.map((ach) => (
                      <li
                        key={ach}
                        className="flex items-start gap-2 text-sm text-[var(--text-muted)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--vue-green)]" />
                        {ach}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <Badge key={tech} variant="subtle">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
