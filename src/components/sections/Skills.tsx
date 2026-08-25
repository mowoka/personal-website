import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";

interface SkillCategory {
  label: string;
  icon: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    label: "Frontend",
    icon: "🖥️",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Vue.js", "HTML5", "CSS3"],
  },
  {
    label: "Backend",
    icon: "⚙️",
    skills: ["Node.js", "Express", "NestJS", "REST APIs", "GraphQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    label: "Cloud & DevOps",
    icon: "☁️",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Vercel", "Terraform", "Linux"],
  },
  {
    label: "Tools & Practices",
    icon: "🛠️",
    skills: ["Git", "Jest", "Vitest", "Playwright", "Figma", "Agile/Scrum", "Code Review", "TDD"],
  },
];

interface ProficiencyItem {
  name: string;
  level: number;
}

const topSkills: ProficiencyItem[] = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "PostgreSQL", level: 80 },
  { name: "AWS / Cloud", level: 75 },
  { name: "Docker / DevOps", level: 72 },
];

function ProficiencyBar({ name, level }: ProficiencyItem) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-[var(--text-secondary)]">{name}</span>
        <span className="text-xs font-semibold text-[var(--vue-green)]">{level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full overflow-hidden bg-[var(--bg-tertiary)]">
        {/* width is dynamic — must stay inline */}
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${level}%`,
            background:
              "linear-gradient(90deg, var(--vue-green) 0%, var(--vue-navy-light) 100%)",
          }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Technical Skills"
          title="What I work with"
          subtitle="A broad toolkit built over 5 years across startups and scale-ups."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Proficiency bars */}
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-sm)] p-8">
            <h3 className="text-base font-bold mb-6 text-[var(--text-primary)]">
              Core Proficiencies
            </h3>
            <div className="flex flex-col gap-5">
              {topSkills.map((skill) => (
                <ProficiencyBar key={skill.name} {...skill} />
              ))}
            </div>
          </div>

          {/* Category badge grids */}
          <div className="flex flex-col gap-5">
            {skillCategories.map((cat) => (
              <div
                key={cat.label}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-sm)] p-5 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg" aria-hidden="true">{cat.icon}</span>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {cat.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <Badge key={skill} variant="accent">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
