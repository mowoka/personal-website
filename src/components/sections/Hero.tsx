import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

const STATS_DATA = [
  { value: "5+", label: "Years Experience" },
  { value: "React JS", label: "Core Stack" },
  { value: "TypeScript", label: "Primary Language" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--vue-navy) 1px, transparent 1px),
                            linear-gradient(90deg, var(--vue-navy) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[var(--vue-green)] opacity-10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-[var(--vue-navy)] opacity-10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-5xl px-6 py-32">
        <div className="flex animate-[fadeInUp_0.6s_ease_forwards] flex-col items-center gap-8 text-center">
          <Badge variant="accent" className="w-fit">
            <span className="mr-2 inline-block h-2 w-2 animate-[pulse-green_2s_ease-in-out_infinite] rounded-full bg-[var(--vue-green)]" />
            Available for opportunities
          </Badge>

          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold tracking-widest text-[var(--vue-green)] uppercase">
              Hello, I&apos;m
            </p>
            <h1 className="text-xl leading-none font-black tracking-tight text-[var(--text-primary)] sm:text-7xl lg:text-8xl">
              Giofanny Mowoka
            </h1>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              <span className="text-[var(--text-secondary)]">Full-Stack </span>
              <span className="gradient-text">Software Developer</span>
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
            5+ years crafting scalable web applications for agency clients.
            Problem solver focused on clean code, robust system design, and
            responsive interfaces.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button as="a" href="#projects" size="lg">
              View My Work
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Button>
            <Button as="a" href="#contact" variant="outline" size="lg">
              Get In Touch
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-2 flex w-full flex-wrap justify-center gap-10 border-t border-[var(--border-color)] pt-2">
            {STATS_DATA.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center pt-6">
                <span className="text-3xl font-black text-[var(--vue-green)]">
                  {stat.value}
                </span>
                <span className="text-sm font-medium text-[var(--text-muted)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 opacity-50 transition-opacity hover:opacity-100"
        aria-label="Scroll to about section"
      >
        <span className="text-xs text-[var(--text-muted)]">Scroll</span>
        <svg
          className="animate-bounce text-[var(--vue-green)]"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
