import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { CLINIC_ASSETS } from '../data/clinicData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Gentle opening entrance
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Scroll-linked cinematic transition away from the hero
      if (videoWrapRef.current) {
        gsap.to(videoWrapRef.current, {
          scale: 1.08,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -70,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '75% top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#0D2136]"
    >
      {/* Full-viewport uploaded dental clinic hero video */}
      <div
        ref={videoWrapRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        {!videoError ? (
          <video
            src={CLINIC_ASSETS.heroVideo}
            poster={CLINIC_ASSETS.architecturalSuite}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            className={`h-full w-full object-cover object-center transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-90'
            }`}
          />
        ) : (
          <img
            src={CLINIC_ASSETS.architecturalSuite}
            alt="Modern Dental Care clinic suite with dentist treating a patient"
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Measured cinematic gradient scrim preserving the smiling patient & dentist on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08192A]/85 via-[#0A2036]/40 to-[#08192A]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08192A]/78 via-[#08192A]/35 to-transparent"
        />
      </div>

      {/* Editorial hero foreground */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-6 pb-16 pt-32 will-change-transform md:px-10 md:pb-24"
      >
        <div className="max-w-2xl">
          <h1 className="hero-reveal text-balance text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
            Where Healthy Smiles{' '}
            <span className="font-serif font-normal italic text-[#BAE6FD]">
              Begin.
            </span>
          </h1>

          <p className="hero-reveal mt-6 max-w-xl text-[clamp(1.02rem,1.4vw,1.2rem)] leading-[1.6] text-white/88">
            Experience exceptional dental care with advanced technology and a team
            that puts your smile first.
          </p>

          <div className="hero-reveal mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#38BDF8] px-7 text-[14px] font-semibold text-[#102A43] transition-all duration-200 hover:bg-white"
            >
              <span>Book Your Appointment</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
            </a>

            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#treatments');
              }}
              className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-7 text-[14px] font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white/20"
            >
              Explore Our Treatments
            </a>
          </div>
        </div>

        {/* Quiet scroll cue */}
        <div className="hero-reveal mt-14 hidden items-center gap-3 text-xs tracking-[0.04em] text-white/70 sm:flex">
          <span className="inline-block h-px w-10 bg-white/45" aria-hidden="true" />
          <span>Scroll to experience the clinic</span>
        </div>
      </div>

      {/* Subtle feathered bottom transition into pure white Introduction scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/10 to-transparent"
      />
    </section>
  );
}
