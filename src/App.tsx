import { useState } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroductionSection } from './components/IntroductionSection';
import { DentistExperienceSection } from './components/DentistExperienceSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { TechnologySection } from './components/TechnologySection';
import { DoctorsSection } from './components/DoctorsSection';
import { SuccessSection } from './components/SuccessSection';
import { AppointmentSection } from './components/AppointmentSection';
import { Footer } from './components/Footer';

export default function App() {
  const { scrollTo } = useSmoothScroll();
  const [preselectedTreatment, setPreselectedTreatment] = useState('');
  const [preselectedNote, setPreselectedNote] = useState('');

  const handleSelectTreatment = (treatmentTitle: string) => {
    setPreselectedTreatment(treatmentTitle);
    scrollTo('#contact');
  };

  const handleRequestDoctor = (doctorName: string) => {
    setPreselectedTreatment('General Consultation');
    setPreselectedNote(`I would like to request a consultation with ${doctorName}.`);
    scrollTo('#contact');
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#17212B]">
      <Navbar onNavigate={scrollTo} />

      <main>
        <HeroSection onNavigate={scrollTo} />
        <IntroductionSection />
        <DentistExperienceSection />
        <TreatmentsSection onSelectTreatment={handleSelectTreatment} />
        <TechnologySection />
        <DoctorsSection onRequestDoctor={handleRequestDoctor} />
        <SuccessSection onNavigate={scrollTo} />
        <AppointmentSection
          preselectedTreatment={preselectedTreatment}
          preselectedNote={preselectedNote}
        />
      </main>

      <Footer onNavigate={scrollTo} />
    </div>
  );
}
