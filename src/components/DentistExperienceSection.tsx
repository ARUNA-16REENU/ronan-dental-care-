import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CLINIC_ASSETS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function DentistExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle ambient background transition from pure white to soft ivory
      gsap.fromTo(
        section,
        { backgroundColor: '#FFFFFF' },
        {
          backgroundColor: '#F8FAFC',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 25%',
            scrub: true,
          },
        }
      );

      // Slow image scale from 95% to 100% + smooth clipping mask
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: 'inset(0% 10% 0% 10% round 20px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top 86%',
              end: 'center 52%',
              scrub: 0.7,
            },
          }
        );
      }

      if (innerRef.current) {
        gsap.fromTo(
          innerRef.current,
          { scale: 0.95 },
          {
            scale: 1,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top 90%',
              end: 'bottom 35%',
              scrub: 0.8,
            },
          }
        );
      }

      gsap.from('.care-copy', {
        x: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F8FAFC] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Primary visual: Dentist carefully examining patient */}
          <div className="lg:col-span-7">
            <div
              ref={frameRef}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white"
            >
              <div
                ref={innerRef}
                className="h-full w-full will-change-transform"
              >
                <SafeImage
                  src={CLINIC_ASSETS.dentistExam}
                  alt="Professional dentist in blue gloves gently examining a relaxed patient using precision dental instruments"
                  objectPosition="50% 42%"
                  fallbackLabel="Careful Clinical Examination"
                />
              </div>
            </div>
          </div>

          {/* Quiet editorial copy */}
          <div className="lg:col-span-5">
            <p className="care-copy text-[13px] font-medium tracking-[0.04em] text-[#0284C7]">
              Dentists at Work
            </p>
            <h2 className="care-copy mt-4 text-balance text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#102A43]">
              Care That Makes You Smile.
            </h2>
            <p className="care-copy mt-6 max-w-[46ch] text-[16px] leading-[1.7] text-[#526273]">
              Every smile deserves attention, expertise and care. Our dental
              professionals focus on making every visit comfortable and
              reassuring.
            </p>

            <div className="care-copy mt-10 grid grid-cols-2 gap-8 border-t border-[#102A43]/10 pt-8">
              <div>
                <p className="text-[28px] font-semibold tracking-[-0.02em] text-[#102A43] tabular-nums">
                  1:1
                </p>
                <p className="mt-1 text-[13px] leading-[1.5] text-[#526273]">
                  Dedicated consultation time before every procedure
                </p>
              </div>
              <div>
                <p className="text-[28px] font-semibold tracking-[-0.02em] text-[#102A43] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-[13px] leading-[1.5] text-[#526273]">
                  Digital imaging reviewed openly with each patient
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
