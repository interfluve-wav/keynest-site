import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  const navLinks = [
    { label: 'Product', id: 'features' },
    { label: 'Docs', id: 'how-it-works' },
    { label: 'Pricing', id: 'cta' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'bg-kn-base/80 backdrop-blur-xl border-b border-kn-border-subtle'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-6 flex items-center justify-between h-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group"
          >
            <span className="text-lg font-semibold text-kn-text tracking-tight">KeyNest</span>
            <span className="w-1.5 h-1.5 rounded-full bg-kn-accent group-hover:scale-125 transition-transform" />
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="px-3 py-2 text-sm font-medium text-kn-text-muted rounded hover:text-kn-text transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button className="px-3 py-2 text-sm font-medium text-kn-text-muted hover:text-kn-text transition-colors">
              Sign In
            </button>
            <button className="px-4 py-2 text-sm font-semibold text-white bg-kn-accent rounded-lg hover:bg-kn-accent-hover transition-colors">
              Get Started
            </button>
          </div>

          <button
            className="md:hidden text-kn-text"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            ) : (
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 1h18M1 7h18M1 13h18" /></svg>
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-kn-base pt-20 md:hidden">
          <div className="flex flex-col px-6 py-8 gap-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left text-xl font-medium text-kn-text-muted hover:text-kn-text transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button className="mt-4 px-6 py-3 text-base font-semibold text-white bg-kn-accent rounded-lg text-center">
              Get Started Free
            </button>
          </div>
        </div>
      )}
    </>
  );
}
