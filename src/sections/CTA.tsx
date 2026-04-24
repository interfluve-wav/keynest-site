import { useScrollReveal } from '../hooks/useScrollReveal';

export default function CTA() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="cta" className="relative bg-kn-base py-24 md:py-20 scroll-mt-nav">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(196,154,108,0.06) 0%, transparent 55%)',
        }}
      />
      <div ref={ref} className="relative max-w-[1200px] mx-auto px-6 text-center">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-3xl md:text-4xl font-semibold text-kn-text tracking-[-0.01em]">
            Ready to simplify secrets?
          </h2>
          <p className="mt-3 text-base text-kn-text-secondary">
            Open source. Self-hosted or managed. You control your keys.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <button className="px-6 py-3 text-sm font-semibold text-white bg-kn-accent rounded-lg hover:bg-kn-accent-hover transition-colors">
              Get Started Free
            </button>
            <button className="px-6 py-3 text-sm font-semibold text-kn-text bg-transparent border border-kn-border-subtle rounded-lg hover:border-kn-text-muted transition-colors">
              Read the Docs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
