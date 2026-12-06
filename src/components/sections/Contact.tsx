import { SectionHeader } from "../ui/SectionHeader";
import { Button } from "../ui/Button";
import { SiWhatsapp } from "react-icons/si";

const contactLinks = [
  {
    label: "Email",
    value: "giomowoka@gmail.com",
    href: "mailto:giomowoka@gmail.com",
    icon: (
      <svg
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
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/mowoka",
    href: "https://github.com/mowoka",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/giofanny-mowoka",
    href: "https://www.linkedin.com/in/giofanny-mowoka/",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "+6283821148288",
    href: "https://wa.me/6283821148288?text=Hi%20Gio%2C%20I%20saw%20your%20portfolio",
    icon: <SiWhatsapp size={20} aria-hidden="true" />,
  },
];

export function Contact() {
  return (
    <section id="contact" className="bg-[var(--bg-secondary)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's work together"
          subtitle="I'm currently open to full-time roles and interesting freelance projects. If you'd like to collaborate or just say hi, my inbox is open."
        />

        <div className="grid items-start gap-10 lg:grid-cols-2">
          {/* Left — CTA */}
          <div className="flex flex-col gap-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 shadow-[var(--shadow-md)]">
            {/* Availability badge */}
            <div className="flex items-center gap-3 rounded-xl border border-[rgba(66,184,131,0.2)] bg-[rgba(66,184,131,0.08)] p-4">
              <span className="h-3 w-3 flex-shrink-0 animate-[pulse-green_2s_ease-in-out_infinite] rounded-full bg-[var(--vue-green)]" />
              <p className="text-sm font-medium text-[var(--vue-green)]">
                Available for new opportunities — Response within 24 h
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-bold text-[var(--text-primary)]">
                Drop me a message
              </h3>
              <p className="text-sm leading-7 text-[var(--text-muted)]">
                Whether it&apos;s a full-time role, a contract project, an
                open-source collaboration, or just wanting to geek out about
                software architecture — I&apos;d love to hear from you.
              </p>
            </div>

            <Button
              as="a"
              href="mailto:alex@example.com"
              size="lg"
              className="w-fit"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Send an Email
            </Button>
          </div>

          {/* Right — Social links */}
          <div className="flex flex-col gap-4">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex items-center gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 no-underline shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--bg-tertiary)] text-[var(--text-muted)] transition-colors duration-200 group-hover:bg-[rgba(66,184,131,0.15)]">
                  {link.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    {link.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--vue-green)]">
                    {link.value}
                  </p>
                </div>
                <svg
                  className="ml-auto text-[var(--vue-green)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
