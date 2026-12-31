import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TECHNOLOGIES } from '../data/clinicData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function TechnologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(TECHNOLOGIES[0].id);

  const activeTech =
    TECHNOLOGIES.find((item) => item.id === activeId) ?? TECHNOLOGIES[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.tech-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      });

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="technology"
      ref={sectionRef}
      className="relative w-full bg-[#102A43] py-24 text-white md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        {/* Top split headline */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="tech-reveal text-[13px] font-medium tracking-[0.04em] text-[#7DD3FC]">
              Modern Dental Technology
            </p>
            <h2 className="tech-reveal mt-4 text-balance text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
              Technology Meets Exceptional Care.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="tech-reveal max-w-[48ch] text-[16px] leading-[1.7] text-white/78">
              Modern equipment and advanced dental technology support a more
              informed and comfortable dental experience.
            </p>
          </div>
        </div>

        {/* Interactive segmented control for equipment */}
        <div
          role="tablist"
          aria-label="Modern dental equipment"
          className="tech-reveal mt-12 flex flex-wrap gap-2 border-b border-white/15 pb-6"
        >
          {TECHNOLOGIES.map((tech) => {
            const isSelected = tech.id === activeTech.id;
            return (
              <button
                key={tech.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveId(tech.id)}
                className={`h-10 shrink-0 whitespace-nowrap rounded-full px-5 text-[13px] font-medium transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#38BDF8] text-[#102A43]'
                    : 'bg-white/8 text-white/85 hover:bg-white/16 hover:text-white'
                }`}
              >
                {tech.label}
              </button>
            );
          })}
        </div>

        {/* Large visual showcase + active equipment caption */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#0B1D2F] lg:col-span-8 lg:aspect-[16/10]">
            <div ref={imageRef} className="h-[112%] w-full -translate-y-[6%] will-change-transform">
              <SafeImage
                key={activeTech.id}
                src={activeTech.image}
                alt={activeTech.imageAlt}
                objectPosition={activeTech.objectPosition}
                scale={activeTech.imageScale}
                origin={activeTech.imageOrigin}
                className="transition-all duration-700 ease-out"
                fallbackLabel={activeTech.title}
              />
            </div>
          </div>

          <div className="flex flex-col justify-between py-2 lg:col-span-4">
            <div>
              <p className="text-[12px] tracking-[0.04em] text-[#7DD3FC]">
                Equipment Spotlight
              </p>
              <h3 className="mt-3 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-white">
                {activeTech.title}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.7] text-white/80">
                {activeTech.description}
              </p>
              <p className="mt-5 border-t border-white/15 pt-5 text-[14px] leading-[1.65] text-white/65">
                {activeTech.detail}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 text-[13px] text-white/75">
              <div>
                <p className="font-medium text-white">Lower Radiation</p>
                <p className="mt-1 text-white/60">Digital CBCT capture</p>
              </div>
              <div>
                <p className="font-medium text-white">Tray-Free Scans</p>
                <p className="mt-1 text-white/60">3D optical accuracy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
