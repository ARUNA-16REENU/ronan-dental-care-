import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface DoctorsSectionProps {
  onRequestDoctor: (doctorName: string) => void;
}

export function DoctorsSection({ onRequestDoctor }: DoctorsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.doctor-intro', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.doctor-profile', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.doctors-grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="doctors"
      ref={sectionRef}
      className="relative w-full bg-white py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[#102A43]/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="doctor-intro text-[13px] font-medium tracking-[0.04em] text-[#0284C7]">
              Meet Our Dentists
            </p>
            <h2 className="doctor-intro mt-3 text-balance text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#102A43]">
              Expert Hands.{' '}
              <span className="font-serif font-normal italic text-[#0284C7]">
                Caring Hearts.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="doctor-intro max-w-[46ch] text-[16px] leading-[1.7] text-[#526273]">
              Meet the professionals dedicated to providing attentive and
              personalized dental care.
            </p>
          </div>
        </div>

        {/* Clean editorial portraits without generic box chrome */}
        <div className="doctors-grid mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10 lg:gap-12">
          {DOCTORS.map((doctor) => (
            <article key={doctor.id} className="doctor-profile group flex flex-col">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
                <SafeImage
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  objectPosition={doctor.objectPosition}
                  scale={doctor.imageScale}
                  origin={doctor.imageOrigin}
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  fallbackLabel={doctor.name}
                />
              </div>

              <div className="mt-6 flex flex-1 flex-col border-b border-[#102A43]/10 pb-6">
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#102A43]">
                  {doctor.name}
                </h3>

                <p className="mt-1.5 text-[13px] text-[#526273]">
                  <span>{doctor.designation}</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span className="text-[#0284C7]">{doctor.expertise}</span>
                </p>

                <p className="mt-4 flex-1 text-[15px] leading-[1.65] text-[#526273]">
                  {doctor.bio}
                </p>

                <button
                  type="button"
                  onClick={() => onRequestDoctor(doctor.name)}
                  className="mt-6 inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-[#102A43] transition-colors duration-200 hover:text-[#0284C7]"
                >
                  <span>Consult with {doctor.name.split(' ').slice(0, 2).join(' ')}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
