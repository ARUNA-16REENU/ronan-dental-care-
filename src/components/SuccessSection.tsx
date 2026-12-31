import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { CLINIC_ASSETS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface SuccessSectionProps {
  onNavigate: (href: string) => void;
}

export function SuccessSection({ onNavigate }: SuccessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Smoothly brighten from soft ivory into luminous pure white
      gsap.fromTo(
        section,
        { backgroundColor: '#EEF5FB' },
        {
          backgroundColor: '#FFFFFF',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 30%',
            scrub: true,
          },
        }
      );

      // Cinematic mask reveal opening around the doctors' thumbs-up portrait
      if (maskRef.current) {
        gsap.fromTo(
          maskRef.current,
          { clipPath: 'inset(10% 8% 10% 8% round 28px)', opacity: 0.75 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: maskRef.current,
              start: 'top 88%',
              end: 'center 52%',
              scrub: 0.8,
            },
          }
        );
      }

      // Subtle slow zoom towards the viewer while keeping faces & thumbs clearly framed
      if (zoomRef.current) {
        gsap.fromTo(
          zoomRef.current,
          { scale: 1.0 },
          {
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.finale-copy', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.finale-copy-block',
          start: 'top 85%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-white py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
        {/* Full-width luminous composition keeping BOTH doctors and BOTH thumbs-up clearly unobstructed */}
        <div
          ref={maskRef}
          className="relative mx-auto w-full overflow-hidden rounded-[20px] bg-[#F1F6FA] shadow-[0_32px_80px_-40px_rgba(16,42,67,0.22)]"
        >
          <div className="aspect-[3/2] w-full max-h-[82vh] overflow-hidden">
            <div ref={zoomRef} className="h-full w-full will-change-transform">
              <SafeImage
                src={CLINIC_ASSETS.doctorsThumbsUp}
                alt="Two smiling Dental Care doctors in white coat and blue scrubs confidently giving thumbs-up behind a dental chair"
                objectPosition="50% 18%"
                fallbackLabel="Your Smile. Our Success."
              />
            </div>
          </div>
        </div>

        {/* Clean editorial finale message placed beneath the photo so zero hands or faces are covered */}
        <div className="finale-copy-block mx-auto mt-14 max-w-3xl text-center md:mt-16">
          <p className="finale-copy text-[13px] font-medium tracking-[0.04em] text-[#0284C7]">
            The Dental Care Promise
          </p>

          <h2 className="finale-copy mt-4 text-balance text-[clamp(2.25rem,4.8vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#102A43]">
            Your Smile.{' '}
            <span className="font-serif font-normal italic text-[#0284C7]">
              Our Success.
            </span>
          </h2>

          <p className="finale-copy mx-auto mt-5 max-w-xl text-[clamp(1.05rem,1.4vw,1.22rem)] leading-[1.6] text-[#526273]">
            Expert dental care. Healthier smiles. Happier lives.
          </p>

          <div className="finale-copy mt-9 flex justify-center">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
              className="inline-flex h-13 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#102A43] px-8 text-[14px] font-medium text-white transition-all duration-200 hover:bg-[#0284C7]"
            >
              <span>Book Your Appointment</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
