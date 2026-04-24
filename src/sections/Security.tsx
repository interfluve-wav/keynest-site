import { useScrollReveal } from '../hooks/useScrollReveal';

const securityFeatures = [
  {
    title: 'End-to-End Encryption',
    description: 'AES-256-GCM. Secrets are encrypted before they leave your machine. Only you hold the keys.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: 'Zero-Knowledge Architecture',
    description: 'KeyNest cannot read your secrets. Our servers only store encrypted ciphertext.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Audit Logging',
    description: 'Every read, write, and rotation is logged with full context. Immutable trails for compliance.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    title: 'SOC 2 Type II',
    description: 'Independently audited. Compliance reports available on request. Enterprise-ready.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function Security() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="bg-kn-base py-24 md:py-16">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-kn-text-muted mb-3">
            Security
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-kn-text tracking-[-0.01em]">
            Built for zero trust.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {securityFeatures.map((feature, i) => (
            <div
              key={feature.title}
              className={`bg-kn-elevated border border-kn-border-subtle rounded-xl p-8 hover:border-kn-accent/20 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: `${i * 100}ms`, transitionDuration: '600ms' }}
            >
              <div className="w-10 h-10 text-kn-accent mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-kn-text mb-2">{feature.title}</h3>
              <p className="text-sm text-kn-text-secondary leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
