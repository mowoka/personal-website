import type { IconType } from "react-icons";
import {
  SiReact,
  SiFlutter,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiWagtail,
  SiPostgresql,
  SiDocker,
  SiVercel,
  SiGit,
  SiJest,
  SiVitest,
  SiFigma,
  SiGitlab,
  SiWordpress,
  SiTrello,
  SiBitbucket,
  SiClaudecode,
  SiPayloadcms,
  SiMysql,
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";
import { SectionHeader } from "../ui/SectionHeader";

/* ── Data ──────────────────────────────────────────────────────────────── */

interface Tech {
  name: string;
  icon: IconType;
  /** Brand colour. Omit for black/white logos so they follow the theme text colour. */
  color?: string;
}

interface StackGroup {
  label: string;
  stack: Tech[];
}

const stackGroups: StackGroup[] = [
  {
    label: "Frontend",
    stack: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "Flutter", icon: SiFlutter, color: "#2496ED" },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Wordpress", icon: SiWordpress },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
    ],
  },
  {
    label: "Backend",
    stack: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress },
      { name: "Payload CMS", icon: SiPayloadcms },
      { name: "Wagtail CMS", icon: SiWagtail, color: "#C21325" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    label: "Cloud & DevOps",
    stack: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Vercel", icon: SiVercel },
    ],
  },
  {
    label: "Tools & Testing",
    stack: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "SiGitlab", icon: SiGitlab, color: "#F05032" },
      { name: "Jest", icon: SiJest, color: "#C21325" },
      { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Trello", icon: SiTrello, color: "#3178C6" },
      { name: "Bitbucket", icon: SiBitbucket, color: "#6E9F18" },
      { name: "Claude Code Agent", icon: SiClaudecode, color: "#F05032" },
    ],
  },
];

/* ── Tile ──────────────────────────────────────────────────────────────── */

function TechTile({ name, icon: Icon, color }: Tech) {
  return (
    <li className="group flex flex-col items-center gap-3 rounded-xl border border-transparent p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-accent)] hover:bg-[var(--bg-card-hover)] hover:shadow-[var(--shadow-accent)]">
      <Icon
        aria-hidden="true"
        className="h-12 w-12 text-[var(--text-primary)] transition-transform duration-300 group-hover:scale-110"
        /* brand colour is per-item data — must stay inline */
        style={color ? { color } : undefined}
      />
      <span className="text-center text-sm leading-tight font-semibold text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-primary)]">
        {name}
      </span>
    </li>
  );
}

/* ── Section ───────────────────────────────────────────────────────────── */

export function Skills() {
  return (
    <section id="skills" className="bg-[var(--bg-primary)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Tech Stack"
          title="What I work with"
          subtitle="The tools I use day to day, built up over 5 years across startups and scale-ups."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {stackGroups.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-sm)]"
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  className="h-5 w-1 rounded-full bg-[var(--vue-green)]"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase">
                  {group.label}
                </h3>
                <span className="ml-auto text-xs font-medium text-[var(--text-muted)]">
                  {group.stack.length} tools
                </span>
              </div>

              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {group.stack.map((tech) => (
                  <TechTile key={tech.name} {...tech} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
