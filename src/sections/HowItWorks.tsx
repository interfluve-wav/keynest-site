import { useScrollReveal } from '../hooks/useScrollReveal';

const steps = [
  {
    num: '01',
    title: 'Install',
    description: 'One command to get started. Works on macOS, Linux, and Windows via WSL.',
    code: 'npm install -g keynest',
  },
  {
    num: '02',
    title: 'Connect',
    description: 'Link your project and authenticate. KeyNest integrates with any infrastructure.',
    code: 'keynest login && keynest link',
  },
  {
    num: '03',
    title: 'Deploy',
    description: 'Secrets are injected at runtime. No code changes needed. No env files committed.',
    code: 'keynest run -- node server.js',
  },
];

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="how-it-works" className="bg-kn-base scroll-mt-nav py-24 md:py-16">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-kn-text-muted mb-3">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-kn-text tracking-[-0.01em]">
            Up and running in minutes.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              <span className="text-4xl font-semibold text-kn-accent">{step.num}</span>
              <h3 className="mt-4 text-lg font-semibold text-kn-text">{step.title}</h3>
              <p className="mt-2 text-sm text-kn-text-secondary leading-relaxed">{step.description}</p>
              <div className="mt-4 bg-kn-elevated border border-kn-border-subtle rounded-lg p-3 font-mono text-sm">
                <span className="text-kn-text-muted">$</span>{' '}
                <span className="text-kn-text">{step.code}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
