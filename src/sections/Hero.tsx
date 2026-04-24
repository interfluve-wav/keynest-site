import { useScrollReveal } from '../hooks/useScrollReveal';

const terminalLines = [
  { text: '$ keynest init --project=api-gateway', delay: '0.5s', color: 'text-kn-text-muted' },
  { text: '✓ Project initialized', delay: '1.0s', color: 'text-kn-accent' },
  { text: '✓ Connected to KeyNest Cloud', delay: '1.3s', color: 'text-kn-accent' },
  { text: '', delay: '1.6s', color: '' },
  { text: '$ keynest set DATABASE_URL', delay: '1.8s', color: 'text-kn-text-muted' },
  { text: '? Enter value: [hidden]', delay: '2.3s', color: 'text-kn-text-muted' },
  { text: '✓ Secret encrypted and stored', delay: '2.8s', color: 'text-kn-accent' },
  { text: '', delay: '3.1s', color: '' },
  { text: '$ keynest rotate --all --auto', delay: '3.3s', color: 'text-kn-text-muted' },
  { text: '✓ 12 secrets rotated (0 failures)', delay: '3.8s', color: 'text-kn-accent' },
  { text: '✓ Next rotation: 30 days', delay: '4.1s', color: 'text-kn-accent' },
];

export default function Hero() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-kn-base pt-16">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-kn-text-muted mb-4">
              Open Source Secret Management
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-[4.5rem] font-semibold text-kn-text leading-[1.05] tracking-[-0.02em]">
              Manage secrets at scale
            </h1>
            <h2 className="mt-2 text-5xl md:text-6xl lg:text-[4.5rem] font-semibold text-kn-text-muted leading-[1.05] tracking-[-0.02em]">
              without the complexity
            </h2>
            <p className="mt-6 text-lg text-kn-text-secondary leading-relaxed max-w-[480px]">
              A unified key manager for SSH, API, and PGP credentials. Deployed as a secure proxy so your AI agents receive keys at runtime — never hardcoded, never exposed.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <button className="px-5 py-2.5 text-sm font-semibold text-white bg-kn-accent rounded-lg hover:bg-kn-accent-hover transition-colors">
                Get Started
              </button>
              <button className="px-5 py-2.5 text-sm font-semibold text-kn-text bg-transparent border border-kn-border-subtle rounded-lg hover:border-kn-text-muted transition-colors">
                View on GitHub
              </button>
            </div>
          </div>

          {/* Right: Terminal */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="bg-kn-elevated border border-kn-border-subtle rounded-xl overflow-hidden shadow-card">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 h-9 border-b border-kn-border-subtle">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-kn-text-muted font-mono">keynest — zsh</span>
              </div>
              {/* Body */}
              <div className="p-5 font-mono text-sm leading-relaxed min-h-[280px]">
                {terminalLines.map((line, i) => (
                  <div
                    key={i}
                    className={`${line.color} ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                    style={{
                      animationDelay: line.delay,
                      animationFillMode: 'forwards',
                    }}
                  >
                    {line.text}
                    {i === terminalLines.length - 1 && (
                      <span className="inline-block w-2 h-4 bg-kn-text ml-0.5 animate-blink align-middle" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
