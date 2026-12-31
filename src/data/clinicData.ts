export const CLINIC_ASSETS = {
  heroVideo: '/assets/aistudio/dental_clinic_vid__911c3379.mp4',
  architecturalSuite: '/assets/aistudio/dent_img1_c14e9e46.jpeg',
  dentistExam: '/assets/aistudio/dent_image2_079254b1.jpeg',
  teethWhitening: '/assets/aistudio/dent_img_3_9240caaa.jpeg',
  digitalEquipment: '/assets/aistudio/dent_img_4_b93d38a9.jpeg',
  doctorsThumbsUp: '/assets/aistudio/dent_img_5_3684efbd.jpeg',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Contact', href: '#contact' },
];

export interface TreatmentItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  highlights: string[];
  duration: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  imageScale: number;
  imageOrigin: string;
  surface: 'white' | 'ivory';
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'general-dentistry',
    number: '01',
    title: 'General Dentistry',
    shortTitle: 'General Dentistry',
    description: 'Essential dental care to support healthy teeth and gums.',
    detail:
      'Comprehensive examinations, gentle professional cleanings, and early preventive guidance tailored around long-term oral health and lasting comfort.',
    highlights: ['Preventive Exams', 'Gentle Hygiene', 'Digital Diagnostics'],
    duration: '45 min',
    image: CLINIC_ASSETS.dentistExam,
    imageAlt: 'Dentist carefully performing a gentle general dental examination with mirror and explorer',
    objectPosition: '50% 48%',
    imageScale: 1.02,
    imageOrigin: '50% 50%',
    surface: 'white',
  },
  {
    id: 'teeth-whitening',
    number: '02',
    title: 'Teeth Whitening',
    shortTitle: 'Teeth Whitening',
    description: 'Professional cosmetic treatments designed to enhance your smile.',
    detail:
      'Clinician-supervised in-office light-activated whitening carefully calibrated for natural radiance, even tone, and minimal post-treatment sensitivity.',
    highlights: ['LED Activation', 'Shade Calibration', 'Enamel-Safe Gel'],
    duration: '60 min',
    image: CLINIC_ASSETS.teethWhitening,
    imageAlt: 'Dr. K. Sharma performing professional LED teeth whitening for a smiling patient',
    objectPosition: '50% 38%',
    imageScale: 1.02,
    imageOrigin: '50% 40%',
    surface: 'ivory',
  },
  {
    id: 'dental-implants',
    number: '03',
    title: 'Dental Implants',
    shortTitle: 'Dental Implants',
    description: 'Modern solutions for replacing missing teeth.',
    detail:
      'Guided by 3D cone-beam imaging and digital arch scans, our restorative implant planning delivers balanced bite alignment and seamless natural aesthetics.',
    highlights: ['3D CBCT Mapping', 'Guided Placement', 'Custom Ceramic Crowns'],
    duration: 'Staged Care',
    image: CLINIC_ASSETS.digitalEquipment,
    imageAlt: 'Digital 3D dental arch model and CBCT workstation supporting implant planning',
    objectPosition: '48% 58%',
    imageScale: 1.32,
    imageOrigin: '48% 55%',
    surface: 'white',
  },
  {
    id: 'orthodontics',
    number: '04',
    title: 'Orthodontics',
    shortTitle: 'Orthodontics',
    description: 'Personalized approaches to improving dental alignment.',
    detail:
      'Discreet clear aligner systems and digitally simulated progression plans help you visualize each subtle refinement before treatment begins.',
    highlights: ['Digital Impressions', 'Clear Aligners', 'Progress Monitoring'],
    duration: '6–18 mo',
    image: CLINIC_ASSETS.digitalEquipment,
    imageAlt: 'Modern panoramic digital X-ray scanner and intraoral scanning unit for orthodontic alignment',
    objectPosition: '55% 24%',
    imageScale: 1.18,
    imageOrigin: '55% 24%',
    surface: 'ivory',
  },
  {
    id: 'root-canal-treatment',
    number: '05',
    title: 'Root Canal Treatment',
    shortTitle: 'Root Canal Treatment',
    description: 'Specialized care focused on treating problems inside the tooth.',
    detail:
      'Calm, precision-guided endodontic care inside serene, sunlit treatment suites preserves natural tooth structure with gentle local anesthesia.',
    highlights: ['Tooth Preservation', 'Focused Optics', 'Quiet Recovery Suite'],
    duration: '60–90 min',
    image: CLINIC_ASSETS.architecturalSuite,
    imageAlt: 'Calm sunlit modern dental suite prepared for precise restorative and endodontic care',
    objectPosition: '52% 60%',
    imageScale: 1.24,
    imageOrigin: '52% 58%',
    surface: 'white',
  },
  {
    id: 'cosmetic-dentistry',
    number: '06',
    title: 'Cosmetic Dentistry',
    shortTitle: 'Cosmetic Dentistry',
    description: 'Enhancing the appearance of your smile through personalized dental treatments.',
    detail:
      'Thoughtfully proportioned porcelain veneers, subtle bonding, and collaborative smile design crafted to honor your natural facial harmony.',
    highlights: ['Smile Architecture', 'Porcelain Craft', 'Natural Proportions'],
    duration: 'Personalized',
    image: CLINIC_ASSETS.teethWhitening,
    imageAlt: 'Patient relaxing during a personalized cosmetic dentistry session with her clinician',
    objectPosition: '36% 42%',
    imageScale: 1.28,
    imageOrigin: '38% 42%',
    surface: 'ivory',
  },
];

export interface TechnologyItem {
  id: string;
  label: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  imageScale: number;
  imageOrigin: string;
}

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    id: 'cbct',
    label: 'Digital X-Ray',
    title: 'Digital 3D CBCT Imaging',
    description:
      'Ultra-low-dose panoramic and three-dimensional diagnostics reveal fine root, nerve, and bone architecture within seconds.',
    detail: 'Instant chairside display allows your dentist to walk through every finding clearly.',
    image: CLINIC_ASSETS.digitalEquipment,
    imageAlt: 'Modern panoramic digital X-ray arm positioned inside a sunlit diagnostic suite',
    objectPosition: '50% 35%',
    imageScale: 1.0,
    imageOrigin: '50% 35%',
  },
  {
    id: 'scanner',
    label: 'Intraoral Scanner',
    title: 'Optical Intraoral Scanning',
    description:
      'Fast, mess-free optical impressions capture full-color 3D models of your teeth without traditional trays.',
    detail: 'Supports accurate clear aligners, ceramic crowns, and custom implant restorations.',
    image: CLINIC_ASSETS.digitalEquipment,
    imageAlt: 'Precision handheld intraoral scanner beside a high-resolution 3D dental arch monitor',
    objectPosition: '46% 62%',
    imageScale: 1.48,
    imageOrigin: '46% 60%',
  },
  {
    id: 'suite',
    label: 'Treatment Rooms',
    title: 'Architectural Treatment Suites',
    description:
      'Floor-to-ceiling natural light, acoustic softening, and warm oak textures turn clinical visits into calm restorative moments.',
    detail: 'Designed from the ground up around patient comfort, privacy, and effortless hygiene.',
    image: CLINIC_ASSETS.architecturalSuite,
    imageAlt: 'Spacious architectural dental treatment suite with floor-to-ceiling garden windows and warm wood inlay',
    objectPosition: '50% 50%',
    imageScale: 1.0,
    imageOrigin: '50% 50%',
  },
  {
    id: 'instruments',
    label: 'Treatment Chairs',
    title: 'Ergonomic Chairs & Precision Optics',
    description:
      'Contour-balanced treatment chairs paired with shadow-free LED illumination support gentle, unhurried clinical work.',
    detail: 'Every instrument bay is seamlessly integrated for a serene, clutter-free environment.',
    image: CLINIC_ASSETS.architecturalSuite,
    imageAlt: 'Ergonomic modern dental treatment chair beneath shadow-free overhead LED lighting',
    objectPosition: '44% 58%',
    imageScale: 1.45,
    imageOrigin: '44% 58%',
  },
];

export interface DoctorItem {
  id: string;
  name: string;
  designation: string;
  expertise: string;
  bio: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  imageScale: number;
  imageOrigin: string;
}

export const DOCTORS: DoctorItem[] = [
  {
    id: 'dr-kavita-sharma',
    name: 'Dr. Kavita Sharma',
    designation: 'Lead Cosmetic Dentist',
    expertise: 'Teeth Whitening & Smile Design',
    bio: 'Known for her calm chairside manner and eye for natural proportion, Dr. Sharma leads personalized aesthetic and whitening care.',
    image: CLINIC_ASSETS.teethWhitening,
    imageAlt: 'Dr. Kavita Sharma smiling while providing gentle cosmetic dental care',
    objectPosition: '68% 24%',
    imageScale: 1.55,
    imageOrigin: '70% 24%',
  },
  {
    id: 'dr-maya-lin',
    name: 'Dr. Maya Lin',
    designation: 'General & Preventive Specialist',
    expertise: 'Family Care & Gentle Hygiene',
    bio: 'Dr. Lin combines thorough preventive diagnostics with an unhurried, reassuring approach that puts every patient at ease.',
    image: CLINIC_ASSETS.doctorsThumbsUp,
    imageAlt: 'Dr. Maya Lin smiling warmly in clinical scrubs',
    objectPosition: '28% 22%',
    imageScale: 1.95,
    imageOrigin: '26% 24%',
  },
  {
    id: 'dr-daniel-patel',
    name: 'Dr. Daniel Patel',
    designation: 'Restorative & Implant Dentist',
    expertise: 'Digital Implants & Orthodontics',
    bio: 'Focusing on 3D-guided implant planning and discreet alignment, Dr. Patel delivers precise, durable outcomes built to last.',
    image: CLINIC_ASSETS.doctorsThumbsUp,
    imageAlt: 'Dr. Daniel Patel smiling confidently in his white coat',
    objectPosition: '68% 22%',
    imageScale: 1.95,
    imageOrigin: '70% 24%',
  },
];

export const CLINIC_INFO = {
  brand: 'Dental Care',
  tagline: 'Healthy Smile. Better Life.',
  address: '420 Pavilion Way, Suite 300',
  city: 'San Francisco, CA 94107',
  phone: '(415) 555-0194',
  email: 'appointments@dentalcare-demo.example',
  hours: [
    { day: 'Monday – Friday', time: '8:30 AM – 6:30 PM' },
    { day: 'Saturday', time: '9:00 AM – 3:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
};
