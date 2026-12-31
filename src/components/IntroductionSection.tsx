import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CLINIC_ASSETS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.intro-text', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      if (maskRef.current) {
        gsap.fromTo(
          maskRef.current,
          { clipPath: 'inset(12% 4% 12% 4% round 20px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: maskRef.current,
              start: 'top 86%',
              end: 'center 52%',
              scrub: 0.8,
            },
          }
        );
      }

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 1.09, yPercent: -4 },
          {
            scale: 1.0,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: maskRef.current,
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
      id="about"
      ref={sectionRef}
      className="relative w-full bg-white py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="intro-text text-balance text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#102A43]">
              More Than Dentistry.{' '}
              <span className="font-serif font-normal italic text-[#0284C7]">
                A Better Experience.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="intro-text max-w-[54ch] text-[16px] leading-[1.7] text-[#526273] md:text-[17px]">
              Discover a new standard of dental care where professional expertise
              meets comfort and modern technology.
            </p>
            <div className="intro-text mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#102A43]/10 pt-5 text-[13px] text-[#526273]">
              <span>Quiet Architectural Suites</span>
              <span aria-hidden="true">·</span>
              <span>Digital Diagnostics</span>
              <span aria-hidden="true">·</span>
              <span>Patient-First Comfort</span>
            </div>
          </div>
        </div>

        {/* Large cinematic suite photograph with scroll-driven mask reveal and parallax */}
        <div
          ref={maskRef}
          className="relative mt-14 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F8FAFC] md:mt-20 md:aspect-[16/9]"
        >
          <div
            ref={imageWrapRef}
            className="h-full w-full will-change-transform"
          >
            <SafeImage
              src={CLINIC_ASSETS.architecturalSuite}
              alt="Bright modern Dental Care treatment suite overlooking a calm courtyard garden as clinicians care for a patient"
              objectPosition="50% 56%"
              loading="eager"
              fallbackLabel="Modern Architectural Treatment Suite"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
