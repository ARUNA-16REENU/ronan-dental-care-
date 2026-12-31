import { CLINIC_INFO, NAV_ITEMS } from '../data/clinicData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#102A43] py-16 text-white md:py-20">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#home');
              }}
              className="text-2xl font-semibold tracking-[-0.02em] text-white"
            >
              {CLINIC_INFO.brand}
            </a>
            <p className="mt-3 max-w-sm text-[15px] leading-[1.65] text-white/70">
              {CLINIC_INFO.tagline} Modern clinical dentistry designed around
              clarity, comfort, and lasting confidence.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#7DD3FC]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/78">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#7DD3FC]">
              Clinic Address
            </p>
            <p className="mt-4 text-[14px] leading-[1.7] text-white/78">
              {CLINIC_INFO.address}
              <br />
              {CLINIC_INFO.city}
              <br />
              <span className="tabular-nums">{CLINIC_INFO.phone}</span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-[12px] text-white/55 sm:flex-row sm:items-center">
          <p>© {year} {CLINIC_INFO.brand}. All rights reserved.</p>
          <p>Interactive showcase demo website · Sample clinic details displayed.</p>
        </div>
      </div>
    </footer>
  );
}
