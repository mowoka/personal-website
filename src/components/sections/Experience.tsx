import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  workExperience: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  stack: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Software Developer",
    company: "PT Softwareseni Indonesia",
    period: "2021 – Present",
    location: "Yogyakarta",
    workExperience: "5+ years",
    type: "Full-time",
    description:
      "Develop product app based on client requirment at project or dedicated team project",
    achievements: [
      "Developed and architected high-scale web and mobile applications using React, Next JS, Flutter.",
      "Implement standardized coding practices and code reviews, reducing production bugs by 20% and improving team development velocity.",
      "Optimized front-end components and assets, resulting in a page peformance into 85 in page load speed across mobile & desktop devices.",
      "Collaborated in cross-functional teams using Scrum SDLC to deliver features 20% faster than previous cycles.",
      "Develop Gold Trading System using React JS & React Native combine with TypeScript, ensure real-time data accuracy and secure transactions.",
      "Develop Property App System using Next JS & Flutter, ensuring system helping sales department to closing property transaction and showing data list of property.",
      "Develop Healthcare App using flutter, ensuring system can bridge customers to purchase health needs",
      "Implement rules SEO to improving company landing page SEO make company website increase SEO rating on google.",
      "Managed and resolved client-facing front-end tickets, ensuring timely bug fixes and feature implementations while strictly adhering to project deadlines and SLAs.",
    ],
    stack: ["Front-End", "Full-Stack", "Mobile Developer"],
  },
  {
    role: "IT Support",
    company: "Validata Teknologi",
    period: "2015 – 2017",
    workExperience: "2+ years",
    location: "Bandung, East Java",
    type: "Full-time",
    description:
      "Work in IT support to maintain and protect client devices from viruses, while also providing support services covering hardware and networking.",
    achievements: [
      "Support client requirement for delivering spec laptop that comfort with client finance budget and client requirement",
      "Setup network area such handling cable traffic & router position when client migration working office",
      "Maintain client device during 10 days IED celebrate when traffic client is huge",
      "Creating formula efficient for re-installing OS at client device when device got trobble by virus or hardware damage",
    ],
    stack: ["Mikrotik", "Network Tools", "Flashdisk"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="bg-[var(--bg-secondary)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Work History"
          title="Where I've worked"
          subtitle="5 years of continuous growth—evolving from junior developer to senior developer within one software house."
        />

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute top-0 bottom-0 left-6 hidden w-px bg-[var(--border-color)] md:block" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <div
                key={exp.company + exp.role}
                className="relative animate-[fadeInUp_0.6s_ease_forwards] md:pl-16"
                /* animationDelay is dynamic — must stay inline */
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute top-6 left-3.5 hidden h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--vue-green)] md:flex ${
                    i === 0
                      ? "bg-[var(--vue-green)]"
                      : "bg-[var(--bg-secondary)]"
                  }`}
                >
                  {i === 0 && <div className="h-2 w-2 rounded-full bg-white" />}
                </div>

                {/* Card */}
                <div
                  className={`rounded-2xl border bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                    i === 0
                      ? "border-[var(--vue-green)] shadow-[var(--shadow-accent)]"
                      : "border-[var(--border-color)] shadow-[var(--shadow-sm)]"
                  }`}
                >
                  <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--vue-green)]">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="accent">{exp.period}</Badge>
                      <Badge variant="accent">{exp.workExperience}</Badge>
                      <Badge variant="default">{exp.location}</Badge>
                    </div>
                  </div>

                  <p className="mb-4 text-sm leading-7 text-[var(--text-secondary)]">
                    {exp.description}
                  </p>

                  <ul className="mb-4 flex flex-col gap-2">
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
