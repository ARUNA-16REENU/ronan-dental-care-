import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO, NAV_ITEMS } from '../data/clinicData';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
          scrolled
            ? 'border-b border-[#102A43]/10 bg-white/90 text-[#102A43] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent text-white'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-6 md:h-[72px] md:px-10">
          {/* Zone 1: Single-element clean brand wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="shrink-0 whitespace-nowrap text-lg font-semibold tracking-[-0.02em] transition-opacity duration-200 hover:opacity-80"
          >
            {CLINIC_INFO.brand}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`nav-underline shrink-0 whitespace-nowrap text-[14px] font-medium transition-colors duration-200 ${
                  scrolled
                    ? 'text-[#17212B]/80 hover:text-[#102A43]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu trigger on small screens) */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className={`hidden shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-[13px] font-medium transition-all duration-200 md:inline-flex ${
                scrolled
                  ? 'bg-[#102A43] text-white hover:bg-[#0284C7]'
                  : 'bg-white text-[#102A43] hover:bg-[#38BDF8] hover:text-[#102A43]'
              }`}
            >
              Book Appointment
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 md:hidden ${
                scrolled
                  ? 'text-[#102A43] hover:bg-[#102A43]/5'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      <div
        className={`fixed inset-0 z-40 bg-white text-[#102A43] transition-all duration-300 ease-out md:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col justify-between px-8 pb-12 pt-28">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                tabIndex={mobileOpen ? 0 : -1}
                className="border-b border-[#102A43]/10 py-5 text-2xl font-medium tracking-[-0.02em] text-[#102A43] transition-colors hover:text-[#0284C7]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex h-12 w-full items-center justify-center rounded-full bg-[#102A43] text-[15px] font-medium text-white transition-colors hover:bg-[#0284C7]"
            >
              Book Your Appointment
            </a>
            <p className="text-center text-xs text-[#526273]">
              {CLINIC_INFO.address} · {CLINIC_INFO.phone}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
