import { useScrollReveal } from '../hooks/useScrollReveal';

const keyTypes = [
  {
    type: 'SSH',
    description: 'ED25519 & RSA keys for server access and Git authentication.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
      </svg>
    ),
  },
  {
    type: 'API',
    description: 'Bearer tokens, OAuth credentials, and service account keys.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    type: 'PGP',
    description: 'Public-private keypairs for signing, encryption, and identity.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
];

export default function KeyTypes() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="bg-kn-base border-y border-kn-border-subtle py-16">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-kn-text-muted">
            Supported Credentials
          </p>
        </div>

        <div className={`grid md:grid-cols-3 gap-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {keyTypes.map((k) => (
            <div key={k.type} className="bg-kn-elevated border border-kn-border-subtle rounded-xl p-6 hover:border-kn-accent/20 transition-all duration-300">
              <div className="w-10 h-10 text-kn-accent mb-4">{k.icon}</div>
              <h3 className="text-lg font-semibold text-kn-text mb-1">{k.type} Keys</h3>
              <p className="text-sm text-kn-text-secondary leading-relaxed">{k.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
