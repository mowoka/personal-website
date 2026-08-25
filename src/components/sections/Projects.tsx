import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

interface Project {
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  gradient: string;
  icon: string;
}

const projects: Project[] = [
  {
    title: "DevBoard",
    description: "Real-time developer dashboard",
    longDescription:
      "A comprehensive dashboard aggregating GitHub activity, CI/CD pipeline status, Jira tickets, and team metrics into a single real-time view. Built with WebSockets and server-sent events.",
    tags: ["Next.js", "TypeScript", "WebSockets", "PostgreSQL", "Tailwind"],
    github: "#",
    demo: "#",
    featured: true,
    gradient: "linear-gradient(135deg, #42b883 0%, #35495e 100%)",
    icon: "📊",
  },
  {
    title: "Pathfinder CLI",
    description: "Monorepo dependency analyser",
    longDescription:
      "A CLI tool that visualises dependency graphs in large monorepos, identifies circular imports, and suggests refactoring paths. Reduced build times by 30% in production use.",
    tags: ["Node.js", "TypeScript", "CLI", "AST parsing", "Graphviz"],
    github: "#",
    featured: true,
    gradient: "linear-gradient(135deg, #6dcf9e 0%, #42b883 100%)",
    icon: "🔍",
  },
  {
    title: "FormFlow",
    description: "Drag-and-drop form builder",
    longDescription:
      "A React-based form builder with a visual drag-and-drop editor, conditional logic, multi-step flows, and an embeddable widget. Used by 2K+ teams.",
    tags: ["React", "DnD Kit", "Zustand", "Node.js", "MongoDB"],
    github: "#",
    demo: "#",
    featured: true,
    gradient: "linear-gradient(135deg, #4a6274 0%, #35495e 100%)",
    icon: "🧱",
  },
  {
    title: "Whispr",
    description: "E2E encrypted messaging API",
    longDescription:
      "A minimal, secure messaging API built on top of Signal Protocol with WebSocket delivery, push notifications, and a self-hosting option via Docker Compose.",
    tags: ["Node.js", "Signal Protocol", "WebSockets", "Docker", "Redis"],
    github: "#",
    gradient: "linear-gradient(135deg, #273849 0%, #42b883 100%)",
    icon: "🔐",
  },
  {
    title: "RateWatch",
    description: "Multi-source currency tracker",
    longDescription:
      "Aggregates exchange rates from 12 sources, detects arbitrage opportunities, and sends smart alerts. Background jobs handle data freshness with zero downtime deployments.",
    tags: ["TypeScript", "Cron jobs", "PostgreSQL", "Telegram Bot", "Vercel"],
    github: "#",
    gradient: "linear-gradient(135deg, #42b883 0%, #6dcf9e 100%)",
    icon: "💱",
  },
  {
    title: "Pixelate",
    description: "Image optimisation microservice",
    longDescription:
      "A Dockerised microservice for on-the-fly image resizing, format conversion (WebP/AVIF), and CDN integration. Achieved 65% reduction in image payload across a production e-commerce site.",
    tags: ["Go", "Sharp", "Docker", "S3", "CloudFront"],
    github: "#",
    gradient: "linear-gradient(135deg, #35495e 0%, #4a6274 100%)",
    icon: "🖼️",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className={`group flex flex-col rounded-2xl border overflow-hidden bg-[var(--bg-card)] shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        project.featured
          ? "border-[rgba(66,184,131,0.3)]"
          : "border-[var(--border-color)]"
      }`}
    >
      {/* Card header — gradient is per-project data, must stay inline */}
      <div
        className="relative h-36 flex items-center justify-center overflow-hidden"
        style={{ background: project.gradient }}
      >
        <span className="text-5xl" aria-hidden="true">{project.icon}</span>
        {project.featured && (
          <span className="absolute top-3 right-3 rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
            Featured
          </span>
        )}
        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <div>
          <h3 className="text-base font-bold text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="text-xs font-medium mt-0.5 text-[var(--vue-green)]">
            {project.description}
          </p>
        </div>

        <p className="text-xs leading-6 flex-1 text-[var(--text-muted)]">
          {project.longDescription}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="subtle">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-1">
          {project.github && (
            <a
              href={project.github}
              className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              className="flex items-center gap-1.5 text-xs font-medium text-[var(--vue-green)] transition-colors link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Portfolio"
          title="Things I've built"
          subtitle="A selection of personal projects and open-source work."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button as="a" href="#" variant="outline">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
            </svg>
            View All on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
}
