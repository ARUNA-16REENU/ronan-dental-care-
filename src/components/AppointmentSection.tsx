import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';

interface AppointmentSectionProps {
  preselectedTreatment: string;
  preselectedNote: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  treatment: string;
  date: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  treatment?: string;
  date?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AppointmentSection({
  preselectedTreatment,
  preselectedNote,
}: AppointmentSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    treatment: preselectedTreatment || '',
    date: '',
    message: preselectedNote || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [formBannerError, setFormBannerError] = useState('');

  useEffect(() => {
    if (preselectedTreatment) {
      setValues((prev) => ({ ...prev, treatment: preselectedTreatment }));
      setSubmittedData(null);
      setErrors((prev) => ({ ...prev, treatment: undefined }));
    }
  }, [preselectedTreatment]);

  useEffect(() => {
    if (preselectedNote) {
      setValues((prev) => ({ ...prev, message: preselectedNote }));
      setSubmittedData(null);
    }
  }, [preselectedNote]);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};

    if (!draft.name.trim()) {
      next.name = 'Please enter your full name.';
    }

    if (!draft.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(draft.email.trim())) {
      next.email = 'Please enter a valid email address (for example, name@domain.com).';
    }

    const digits = draft.phone.replace(/\D/g, '');
    if (!draft.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (digits.length < 7) {
      next.phone = 'Please enter a valid phone number with at least 7 digits.';
    }

    if (!draft.treatment.trim()) {
      next.treatment = 'Please select your preferred treatment.';
    }

    if (!draft.date.trim()) {
      next.date = 'Please choose a preferred appointment date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(`${draft.date}T00:00:00`);
      if (Number.isNaN(selected.getTime()) || selected < today) {
        next.date = 'Please choose today or a future date.';
      }
    }

    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (formBannerError) {
      setFormBannerError('');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setFormBannerError('Please review the highlighted fields before submitting your request.');
      return;
    }

    setFormBannerError('');
    setSubmittedData({ ...values });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setValues({
      name: '',
      email: '',
      phone: '',
      treatment: '',
      date: '',
      message: '',
    });
    setErrors({});
    setFormBannerError('');
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const inputBase =
    'mt-2 w-full rounded-lg border bg-white px-4 py-3 text-[15px] text-[#17212B] placeholder:text-[#526273]/60 transition-colors duration-150 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25';

  return (
    <section
      id="contact"
      className="relative w-full border-t border-[#102A43]/10 bg-[#F8FAFC] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Clinic details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#0284C7]">
                Appointments & Contact
              </p>
              <h2 className="mt-3 text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#102A43]">
                Request Your Visit.
              </h2>
              <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.7] text-[#526273]">
                Share your preferred treatment and date. This form demonstrates a
                frontend appointment request flow for showcase purposes.
              </p>

              <dl className="mt-10 space-y-6 border-t border-[#102A43]/10 pt-8 text-[15px]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" strokeWidth={1.6} />
                  <div>
                    <dt className="font-medium text-[#102A43]">Clinic Location</dt>
                    <dd className="mt-1 text-[#526273]">
                      {CLINIC_INFO.address}, {CLINIC_INFO.city}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" strokeWidth={1.6} />
                  <div>
                    <dt className="font-medium text-[#102A43]">Phone (Demo)</dt>
                    <dd className="mt-1 text-[#526273] tabular-nums">{CLINIC_INFO.phone}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" strokeWidth={1.6} />
                  <div>
                    <dt className="font-medium text-[#102A43]">Email (Demo)</dt>
                    <dd className="mt-1 break-all text-[#526273]">{CLINIC_INFO.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" strokeWidth={1.6} />
                  <div className="w-full">
                    <dt className="font-medium text-[#102A43]">Clinic Hours</dt>
                    <dd className="mt-2 space-y-1.5 text-[14px] text-[#526273]">
                      {CLINIC_INFO.hours.map((row) => (
                        <div key={row.day} className="flex justify-between gap-4">
                          <span>{row.day}</span>
                          <span className="tabular-nums">{row.time}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <p className="mt-10 border-t border-[#102A43]/10 pt-5 text-[12px] leading-[1.6] text-[#526273]">
              Demo notice: Submitting this form previews a confirmation screen locally in
              your browser. No data is transmitted and no real appointment is booked.
            </p>
          </div>

          {/* Right column: Interactive Appointment Request Form */}
          <div className="rounded-2xl border border-[#102A43]/10 bg-white p-7 sm:p-10 lg:col-span-7">
            {submittedData ? (
              <div className="flex h-full flex-col justify-center py-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0284C7]">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-[26px] font-semibold tracking-[-0.02em] text-[#102A43]">
                  Demo Request Received
                </h3>

                <p className="mt-3 max-w-lg text-[15px] leading-[1.7] text-[#526273]">
                  Thank you, <span className="font-medium text-[#102A43]">{submittedData.name}</span>.
                  This preview captured your request locally—no appointment has actually
                  been scheduled with a clinic.
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 border-y border-[#102A43]/10 py-6 text-[14px] sm:grid-cols-2">
                  <div>
                    <dt className="text-[#526273]">Preferred Treatment</dt>
                    <dd className="mt-1 font-medium text-[#102A43]">
                      {submittedData.treatment}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#526273]">Preferred Date</dt>
                    <dd className="mt-1 font-medium text-[#102A43] tabular-nums">
                      {submittedData.date}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#526273]">Email</dt>
                    <dd className="mt-1 font-medium text-[#102A43]">{submittedData.email}</dd>
                  </div>
                  <div>
                    <dt className="text-[#526273]">Phone</dt>
                    <dd className="mt-1 font-medium text-[#102A43] tabular-nums">
                      {submittedData.phone}
                    </dd>
                  </div>
                  {submittedData.message.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="text-[#526273]">Additional Message</dt>
                      <dd className="mt-1 text-[#17212B]">{submittedData.message}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-[#102A43]/20 px-6 text-[13px] font-medium text-[#102A43] transition-colors duration-200 hover:border-[#102A43] hover:bg-[#102A43] hover:text-white"
                  >
                    Submit Another Demo Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {formBannerError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{formBannerError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-[13px] font-medium text-[#102A43]"
                    >
                      Patient Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="patient-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      value={values.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'patient-name-error' : undefined}
                      className={`${inputBase} ${
                        errors.name ? 'border-red-400' : 'border-[#102A43]/15'
                      }`}
                    />
                    {errors.name && (
                      <p id="patient-name-error" className="mt-1.5 text-[12px] text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-email"
                      className="block text-[13px] font-medium text-[#102A43]"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="patient-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="alex@example.com"
                      value={values.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'patient-email-error' : undefined}
                      className={`${inputBase} ${
                        errors.email ? 'border-red-400' : 'border-[#102A43]/15'
                      }`}
                    />
                    {errors.email && (
                      <p id="patient-email-error" className="mt-1.5 text-[12px] text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-[13px] font-medium text-[#102A43]"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(415) 555-0199"
                      value={values.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'patient-phone-error' : undefined}
                      className={`${inputBase} ${
                        errors.phone ? 'border-red-400' : 'border-[#102A43]/15'
                      }`}
                    />
                    {errors.phone && (
                      <p id="patient-phone-error" className="mt-1.5 text-[12px] text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-[13px] font-medium text-[#102A43]"
                    >
                      Preferred Appointment Date <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="preferred-date"
                      name="date"
                      type="date"
                      min={todayIso}
                      value={values.date}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'preferred-date-error' : undefined}
                      className={`${inputBase} tabular-nums ${
                        errors.date ? 'border-red-400' : 'border-[#102A43]/15'
                      }`}
                    />
                    {errors.date && (
                      <p id="preferred-date-error" className="mt-1.5 text-[12px] text-red-700">
                        {errors.date}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="preferred-treatment"
                    className="block text-[13px] font-medium text-[#102A43]"
                  >
                    Preferred Treatment <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="preferred-treatment"
                    name="treatment"
                    value={values.treatment}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.treatment)}
                    aria-describedby={
                      errors.treatment ? 'preferred-treatment-error' : undefined
                    }
                    className={`${inputBase} ${
                      errors.treatment ? 'border-red-400' : 'border-[#102A43]/15'
                    }`}
                  >
                    <option value="">Select a treatment</option>
                    {TREATMENTS.map((item) => (
                      <option key={item.id} value={item.shortTitle}>
                        {item.shortTitle}
                      </option>
                    ))}
                    <option value="General Consultation">General Consultation</option>
                  </select>
                  {errors.treatment && (
                    <p
                      id="preferred-treatment-error"
                      className="mt-1.5 text-[12px] text-red-700"
                    >
                      {errors.treatment}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="additional-message"
                    className="block text-[13px] font-medium text-[#102A43]"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="additional-message"
                    name="message"
                    rows={4}
                    placeholder="Share any questions, comfort preferences, or preferred doctor..."
                    value={values.message}
                    onChange={handleChange}
                    className={`${inputBase} resize-none border-[#102A43]/15`}
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#102A43] px-8 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#0284C7] sm:w-auto"
                  >
                    Request Appointment
                  </button>
                  <p className="text-[12px] text-[#526273]">
                    Required fields marked * · Demo submission only
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
