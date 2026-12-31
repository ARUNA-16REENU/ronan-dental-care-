import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface TreatmentsSectionProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

export function TreatmentsSection({ onSelectTreatment }: TreatmentsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = containerRef.current;
    if (!container || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>('.treatment-scene');

      scenes.forEach((scene) => {
        const mask = scene.querySelector<HTMLElement>('.treatment-mask');
        const media = scene.querySelector<HTMLElement>('.treatment-media');
        const copies = scene.querySelectorAll<HTMLElement>('.treatment-copy');

        if (mask) {
          gsap.fromTo(
            mask,
            { clipPath: 'inset(10% 0% 10% 0% round 20px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: scene,
                start: 'top 82%',
                end: 'center 52%',
                scrub: 0.7,
              },
            }
          );
        }

        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.08, yPercent: -3 },
            {
              scale: 1.0,
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: scene,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (copies.length > 0) {
          gsap.from(copies, {
            y: 34,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: scene,
              start: 'top 68%',
              once: true,
            },
          });
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const toggleDetail = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);
  };

  return (
    <section
      id="treatments"
      ref={containerRef}
      className="relative w-full bg-white"
    >
      {/* Editorial opening header */}
      <div className="bg-white pb-8 pt-24 md:pb-12 md:pt-32">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#102A43]/10 pb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#0284C7]">
                Dental Treatments
              </p>
              <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#102A43]">
                Six Disciplines. One Standard of Care.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-[1.65] text-[#526273]">
              Scroll through each treatment chapter to explore how precision and
              calm hospitality shape every appointment.
            </p>
          </div>
        </div>
      </div>

      {/* Six individual full-moment alternating treatment scenes */}
      <div>
        {TREATMENTS.map((treatment, index) => {
          const isReversed = index % 2 === 1;
          const isExpanded = expandedId === treatment.id;

          return (
            <article
              key={treatment.id}
              className={`treatment-scene relative flex min-h-[78vh] w-full items-center py-20 md:min-h-[84vh] md:py-28 ${
                treatment.surface === 'ivory' ? 'bg-[#F8FAFC]' : 'bg-white'
              }`}
            >
              <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
                {/* Image column */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="treatment-mask relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#EBF2F7]">
                    <div className="treatment-media h-full w-full will-change-transform">
                      <SafeImage
                        src={treatment.image}
                        alt={treatment.imageAlt}
                        objectPosition={treatment.objectPosition}
                        scale={treatment.imageScale}
                        origin={treatment.imageOrigin}
                        fallbackLabel={treatment.title}
                      />
                    </div>
                  </div>
                </div>

                {/* Content column */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="treatment-copy flex items-baseline gap-4">
                    <span className="font-serif text-[clamp(2.75rem,4.5vw,4.25rem)] font-normal leading-none tracking-[-0.03em] text-[#38BDF8] tabular-nums">
                      {treatment.number}
                    </span>
                    <span className="text-[13px] text-[#526273]">
                      Typical visit · {treatment.duration}
                    </span>
                  </div>

                  <h3 className="treatment-copy mt-5 text-balance text-[clamp(1.75rem,3vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#102A43]">
                    {treatment.title}
                  </h3>

                  <p className="treatment-copy mt-4 max-w-[44ch] text-[17px] leading-[1.65] text-[#17212B]/85">
                    {treatment.description}
                  </p>

                  {/* Unboxed quiet metadata highlights */}
                  <div className="treatment-copy mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#102A43]/10 pt-5 text-[13px] text-[#526273]">
                    {treatment.highlights.map((item, idx) => (
                      <span key={item} className="inline-flex items-center gap-3">
                        <span>{item}</span>
                        {idx < treatment.highlights.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Expandable clinical overview */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isExpanded
                        ? 'mt-5 grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[46ch] text-[15px] leading-[1.7] text-[#526273]">
                        {treatment.detail}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="treatment-copy mt-8 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onSelectTreatment(treatment.shortTitle)}
                      className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#102A43] px-6 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#0284C7]"
                    >
                      <span>Request This Treatment</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleDetail(treatment.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-[#102A43] transition-colors duration-200 hover:text-[#0284C7]"
                    >
                      <span>{isExpanded ? 'Less Detail' : 'Treatment Overview'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
