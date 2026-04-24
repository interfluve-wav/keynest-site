import { useScrollReveal } from '../hooks/useScrollReveal';

/* CSS-built Secrets Dashboard Mockup */
function SecretsMockup() {
  const secrets = [
    { name: 'DATABASE_URL', env: 'production', rotated: '2 hours ago', status: 'ok' },
    { name: 'STRIPE_KEY', env: 'production', rotated: '1 day ago', status: 'ok' },
    { name: 'API_SECRET', env: 'staging', rotated: '3 days ago', status: 'warn' },
    { name: 'JWT_SIGNING_KEY', env: 'development', rotated: '1 week ago', status: 'ok' },
    { name: 'REDIS_PASSWORD', env: 'production', rotated: '2 hours ago', status: 'ok' },
  ];

  return (
    <div className="bg-white border border-kn-border-light rounded-xl overflow-hidden shadow-card">
      <div className="px-4 py-3 border-b border-kn-border-light flex items-center justify-between">
        <span className="text-sm font-medium text-kn-text-dark">Secrets</span>
        <div className="flex gap-2">
          <span className="px-2 py-1 text-xs bg-kn-light-2 rounded text-kn-text-dark-secondary">All</span>
          <span className="px-2 py-1 text-xs rounded text-kn-text-dark-secondary">Production</span>
        </div>
      </div>
      <div className="divide-y divide-kn-border-light">
        {secrets.map((s) => (
          <div key={s.name} className="px-4 py-3 flex items-center justify-between hover:bg-kn-light-2/50 transition-colors">
            <div className="flex items-center gap-3">
              <span className={`w-2 h-2 rounded-full ${s.status === 'ok' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span className="text-sm font-medium text-kn-text-dark font-mono">{s.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-2 py-0.5 text-xs rounded font-medium ${
                s.env === 'production' ? 'bg-red-50 text-red-700' :
                s.env === 'staging' ? 'bg-blue-50 text-blue-700' :
                'bg-gray-100 text-gray-600'
              }`}>{s.env}</span>
              <span className="text-xs text-kn-text-dark-secondary">{s.rotated}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* CSS-built CLI Mockup */
function CLIMockup() {
  return (
    <div className="bg-kn-elevated border border-kn-border-subtle rounded-xl overflow-hidden">
      <div className="px-4 py-2 border-b border-kn-border-subtle flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-4 font-mono text-sm space-y-1">
        <div><span className="text-kn-text-muted">$</span> <span className="text-kn-text">keynest set DATABASE_URL</span></div>
        <div className="text-kn-text-secondary">? Enter value: <span className="text-kn-text">**************</span></div>
        <div className="text-kn-accent">✓ Secret encrypted and stored</div>
        <div className="h-2" />
        <div><span className="text-kn-text-muted">$</span> <span className="text-kn-text">keynest get DATABASE_URL</span></div>
        <div className="text-kn-text-secondary font-mono">postgres://...</div>
        <div className="h-2" />
        <div><span className="text-kn-text-muted">$</span> <span className="text-kn-text">keynest rotate --all</span></div>
        <div className="text-kn-accent">✓ 12 secrets rotated</div>
      </div>
    </div>
  );
}

/* CSS-built Permission Matrix Mockup */
function PermissionMockup() {
  const users = [
    { name: 'lead@company.com', role: 'Admin', envs: ['dev', 'staging', 'prod'] },
    { name: 'dev@company.com', role: 'Engineer', envs: ['dev', 'staging'] },
    { name: 'ops@company.com', role: 'Viewer', envs: ['dev'] },
  ];

  return (
    <div className="bg-white border border-kn-border-light rounded-xl overflow-hidden shadow-card">
      <div className="px-4 py-3 border-b border-kn-border-light">
        <span className="text-sm font-medium text-kn-text-dark">Team Access</span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-[1fr,auto,auto,auto,auto] gap-x-4 gap-y-3 text-sm">
          <div className="text-xs font-medium text-kn-text-dark-secondary uppercase tracking-wider">Member</div>
          <div className="text-xs font-medium text-kn-text-dark-secondary uppercase tracking-wider text-center">Role</div>
          <div className="text-xs font-medium text-kn-text-dark-secondary uppercase tracking-wider text-center">Dev</div>
          <div className="text-xs font-medium text-kn-text-dark-secondary uppercase tracking-wider text-center">Staging</div>
          <div className="text-xs font-medium text-kn-text-dark-secondary uppercase tracking-wider text-center">Prod</div>
          
          {users.map((u) => (
            <>
              <div className="text-kn-text-dark font-medium py-1">{u.name}</div>
              <div className="text-center">
                <span className="px-2 py-0.5 text-xs rounded bg-kn-light-2 text-kn-text-dark-secondary">{u.role}</span>
              </div>
              {['dev', 'staging', 'prod'].map((env) => (
                <div key={env} className="flex justify-center py-1">
                  {u.envs.includes(env) ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
                  ) : (
                    <span className="w-4 h-px bg-kn-border-light-2 self-center" />
                  )}
                </div>
              ))}
            </>
          ))}
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    eyebrow: 'Dashboard',
    title: 'All your secrets. One view.',
    description: 'See every secret across every environment. Rotate, revoke, and audit from a single interface. No more guessing what lives where.',
    mockup: <SecretsMockup />,
    reverse: false,
  },
  {
    eyebrow: 'CLI',
    title: 'Built for developers.',
    description: 'A CLI that feels like a modern dev tool. Fast, scriptable, and integrates with your existing CI/CD workflows without friction.',
    mockup: <CLIMockup />,
    reverse: true,
  },
  {
    eyebrow: 'Access Control',
    title: 'Granular permissions.',
    description: 'Define who can access what by environment, role, and project. Enforce least-privilege automatically without slowing anyone down.',
    mockup: <PermissionMockup />,
    reverse: false,
  },
];

export default function Features() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="features" className="bg-kn-light scroll-mt-nav py-24 md:py-16">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6 space-y-24 md:space-y-16">
        {features.map((feature, i) => (
          <div
            key={feature.title}
            className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            <div className={feature.reverse ? 'lg:order-2' : ''}>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-kn-accent mb-3">
                {feature.eyebrow}
              </p>
              <h3 className="text-3xl md:text-4xl font-semibold text-kn-text-dark leading-tight tracking-[-0.01em]">
                {feature.title}
              </h3>
              <p className="mt-4 text-base text-kn-text-dark-secondary leading-relaxed max-w-[440px]">
                {feature.description}
              </p>
            </div>
            <div className={feature.reverse ? 'lg:order-1' : ''}>
              {feature.mockup}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
