// ─────────────────────────────────────────────────────────────
// Talk.tsx — the contact / "talk to me" section.
//
// 📚 Beginner notes:
//  • `<a href="mailto:...">` opens the user's mail client — no JS
//    needed.
//  • `target="_blank" rel="noopener noreferrer"` opens external
//    links in a new tab safely. `rel="noopener"` prevents the new
//    page from accessing the originating window's `window.opener`.
// ─────────────────────────────────────────────────────────────

// basePath is set at build time (e.g. "/sheikhziad" for the Pages
// project URL). Next prefixes its own routing/assets automatically,
// but NOT raw <a href> strings to public/ files — so we prepend it
// ourselves for the resume link.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const links = [
  { label: 'Email', href: 'mailto:sheikhziadwork@gmail.com', value: 'sheikhziadwork@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sheikh-ziad-ahmed-b3391319a/', value: 'sheikh-ziad-ahmed' },
  { label: 'GitHub', href: 'https://github.com/sheikhziad', value: 'sheikhziad' },
  { label: 'Resume', href: `${basePath}/resume.pdf`, value: '2026 — PDF' },
];

export default function Talk() {
  return (
    <section
      id="talk"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 py-24"
    >
      <div className="max-w-5xl mx-auto w-full">
        <p className="font-mono text-xs md:text-sm text-neon-cyan uppercase tracking-[0.3em] mb-8">
          Talk
        </p>

        <h2 className="font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.95] tracking-tightest text-ink-900 mb-10 text-balance">
          Got a 0→1 idea?
          <br />
          <span className="text-ink-700 italic">I'm probably interested.</span>
        </h2>

        <p className="text-base md:text-xl text-ink-700 max-w-2xl text-pretty leading-relaxed mb-16">
          Looking for a Forward Deployed Engineer, technical PM, or
          customer-success lead — someone who takes products from client
          requirements to production. Based in Mangaluru, India — open to
          relocation with sponsorship, or remote worldwide.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink-300/40 border border-ink-300/40">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') || l.href.startsWith('/') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="bg-ink-50/80 p-6 md:p-8 group hover:bg-ink-100/80 transition-colors flex items-center justify-between"
            >
              <div>
                <div className="font-mono text-xs text-ink-600 uppercase tracking-widest mb-1">
                  {l.label}
                </div>
                <div className="font-display text-2xl md:text-3xl text-ink-900 tracking-tight">
                  {l.value}
                </div>
              </div>
              <span className="text-neon-cyan text-2xl group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>
          ))}
        </div>

        <footer className="mt-24 pt-8 border-t border-ink-300/40 flex flex-col md:flex-row md:justify-between gap-4 text-xs font-mono text-ink-600">
          <span>© Sheikh Ziad Ahmed · 2026</span>
          <span>
            Built with{' '}
            <a
              href="https://claude.com/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-700 hover:text-neon-cyan transition-colors"
            >
              Claude Code
            </a>{' '}
            · Next.js · Three.js · GSAP
          </span>
        </footer>
      </div>
    </section>
  );
}
