import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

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
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[var(--vue-navy)] opacity-10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-6 py-32 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Text content */}
          <div className="flex flex-col gap-6 lg:max-w-2xl animate-[fadeInUp_0.6s_ease_forwards]">
            <Badge variant="accent" className="w-fit">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--vue-green)] animate-[pulse-green_2s_ease-in-out_infinite]" />
              Available for opportunities
            </Badge>

            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold tracking-widest uppercase text-[var(--vue-green)]">
                Hello, I&apos;m
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none text-[var(--text-primary)]">
                Alex Chen
              </h1>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                <span className="text-[var(--text-secondary)]">Full-Stack </span>
                <span className="gradient-text">Software Engineer</span>
              </h2>
            </div>

            <p className="text-lg leading-relaxed max-w-xl text-[var(--text-muted)]">
              5 years crafting performant, scalable web applications. I turn
              complex problems into clean, user-focused solutions — from
              system architecture to pixel-perfect UIs.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button as="a" href="#projects" size="lg">
                View My Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
              <Button as="a" href="#contact" variant="outline" size="lg">
                Get In Touch
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              {[
                { value: "5+", label: "Years Experience" },
                { value: "30+", label: "Projects Shipped" },
                { value: "15+", label: "Happy Clients" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl font-black text-[var(--vue-green)]">
                    {stat.value}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Avatar / Visual */}
          <div className="relative flex-shrink-0 animate-[fadeIn_0.6s_ease_forwards] [animation-delay:0.3s]">
            <div
              className="relative h-72 w-72 sm:h-80 sm:w-80 rounded-3xl overflow-hidden shadow-[var(--shadow-accent)]"
              style={{
                background:
                  "linear-gradient(135deg, var(--vue-green) 0%, var(--vue-navy) 100%)",
              }}
            >
              {/* Placeholder avatar */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="h-24 w-24 rounded-full bg-white/20 flex items-center justify-center">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <span className="text-white/80 text-sm font-medium">Alex Chen</span>
              </div>
              <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/10" />
              <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-8 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-md)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">💻</span>
                <div>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    Currently building
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    React · Node · TypeScript
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity"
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
