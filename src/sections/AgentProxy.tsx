import { useScrollReveal } from '../hooks/useScrollReveal';

/* CSS-built Agent Proxy Flow Diagram */
function ProxyFlowDiagram() {
  return (
    <div className="bg-kn-elevated border border-kn-border-subtle rounded-xl p-6">
      <div className="flex flex-col gap-4">
        {/* Step 1: Agent Request */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-kn-accent-dim flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-kn-accent">
              <path d="M12 2a3 3 0 0 0-3 3v14a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10h-1a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2Z" />
              <path d="M5 10h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Z" />
            </svg>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-kn-text">AI Agent</div>
            <div className="text-xs text-kn-text-muted">Requests key via KeyNest Proxy</div>
          </div>
          <div className="text-xs font-mono text-kn-accent bg-kn-accent-dim px-2 py-1 rounded">HTTPS</div>
        </div>

        {/* Arrow */}
        <div className="flex justify-center">
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-kn-text-muted">
            <path d="M8 4v16M4 16l4 4 4-4" />
          </svg>
        </div>

        {/* Step 2: KeyNest Proxy */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-kn-accent-dim flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-kn-accent">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-kn-text">KeyNest Proxy</div>
            <div className="text-xs text-kn-text-muted">Authenticates agent, fetches key, delivers encrypted</div>
          </div>
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-xs text-kn-text-muted">Live</span>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex justify-center">
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-kn-text-muted">
            <path d="M8 4v16M4 16l4 4 4-4" />
          </svg>
        </div>

        {/* Step 3: Agent Receives Key */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-kn-accent-dim-2 flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-kn-accent">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-kn-text">Agent Receives Key</div>
            <div className="text-xs text-kn-text-muted">Runtime injection — never persisted to disk</div>
          </div>
          <div className="text-xs font-mono text-kn-accent bg-kn-accent-dim px-2 py-1 rounded">Memory-only</div>
        </div>
      </div>
    </div>
  );
}

export default function AgentProxy() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="bg-kn-base py-24 md:py-16">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Diagram */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <ProxyFlowDiagram />
          </div>

          {/* Right: Text */}
          <div className={`transition-all duration-700 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-kn-text-muted mb-3">
              AI Agent Proxy
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-kn-text leading-tight tracking-[-0.01em]">
              Keys delivered to agents at runtime.
            </h2>
            <p className="mt-4 text-base text-kn-text-secondary leading-relaxed">
              KeyNest runs as a proxy between your AI agents and their target services. Agents request credentials over HTTPS, KeyNest authenticates the request, fetches the key, and delivers it directly into the agent's memory. Keys are never hardcoded in source, never written to environment files, and never exposed in logs.
            </p>
            <div className="mt-6 space-y-3">
              {[
                'No keys in source code or repositories',
                'No env files on disk or in containers',
                'No credential exposure in logs or traces',
                'Automatic rotation without restarting agents',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-kn-accent shrink-0">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span className="text-sm text-kn-text-secondary">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
