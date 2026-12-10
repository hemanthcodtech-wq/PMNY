import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldAlert,
  Check,
  Edit3,
  Phone,
  MessageCircle,
  Lock,
} from 'lucide-react';
import PageHero from '../components/common/PageHero';
import { OPPORTUNITIES } from '../data/opportunitiesData';
import { CATALOGUE_CATEGORIES } from '../data/categoriesData';
import { BUSINESS_INFO } from '../data/businessData';

const schema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  mobile: z.string().min(10, 'Valid mobile number is required'),
  email: z.string().email('Valid email address is required'),
  city: z.string().min(2, 'City or district is required'),
  state: z.string().min(2, 'State is required'),
  preferredOpportunity: z.string().min(1, 'Please select a preferred opportunity'),
  alternativeOpportunity: z.string().optional(),
  preferredIndustry: z.string().min(1, 'Please select a preferred industry'),
  preferredLocation: z.string().min(2, 'Preferred business location is required'),
  previousExperience: z.string().min(1, 'Please select your experience level'),
  currentOccupation: z.string().optional(),
  relevantSkills: z.string().optional(),
  reasonForStarting: z.string().min(10, 'Please briefly share your reason for starting'),
  startingTimeframe: z.string().min(1, 'Please select a timeframe'),
  premisesAvailability: z.string().optional(),
  supportRequirements: z.string().optional(),
  additionalInfo: z.string().optional(),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the Privacy Policy' }),
  }),
  disclaimerAck: z.literal(true, {
    errorMap: () => ({ message: 'You must acknowledge the Funding Disclaimer' }),
  }),
});

const STEPS = [
  'Personal Info',
  'Business Interests',
  'Background',
  'Requirements',
  'Review & Submit',
];

const inputClass =
  'w-full rounded-xl border border-[#E2E8F0] bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#101828] focus:bg-white focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all';

export default function Apply() {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get('opportunity') || '';

  const [step, setStep] = useState(0);
  const [referenceNo, setReferenceNo] = useState('');

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      preferredOpportunity: preselected,
      state: 'Andhra Pradesh',
      preferredIndustry: 'Retail & Electronics',
      previousExperience: 'Aspiring / First-time Entrepreneur',
      startingTimeframe: 'Within 1–3 Months',
    },
  });

  const values = watch();

  const stepFields = [
    ['fullName', 'mobile', 'email', 'city', 'state'],
    ['preferredOpportunity', 'preferredIndustry', 'preferredLocation'],
    ['previousExperience', 'reasonForStarting'],
    ['startingTimeframe'],
    ['privacyConsent', 'disclaimerAck'],
  ];

  const nextStep = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const onSubmit = () => {
    const ref = `PMNY-${Date.now().toString().slice(-6)}`;
    setReferenceNo(ref);
  };

  if (referenceNo) {
    return (
      <section className="pt-36 pb-24 bg-[#FAF8F2] min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#D4AF37] shadow-xl text-center space-y-5">
            <CheckCircle2 className="w-14 h-14 text-[#1256A0] mx-auto" />
            <h1 className="font-sora text-3xl font-extrabold text-[#081C3D]">
              Application Submitted
            </h1>
            <p className="font-jakarta text-sm text-[#64748B]">
              Thank you for expressing interest in partnering with {BUSINESS_INFO.companyName}.
            </p>
            <div className="p-4 rounded-2xl bg-[#EDF3FA] border border-[#1256A0]/20">
              <span className="text-xs text-[#64748B] block">Application Reference Number</span>
              <span className="font-space text-2xl font-bold text-[#081C3D]">{referenceNo}</span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              {BUSINESS_INFO.fundingDisclaimer} Submission of this application does not guarantee
              approval. Our team will review your enquiry and contact you.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm"
              >
                Return to Home
              </Link>
              <Link
                to="/opportunities"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#E2E8F0] text-[#081C3D] font-sora font-bold text-sm"
              >
                Explore More Opportunities
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>Apply for Partnership | PMNY</title>
        <meta
          name="description"
          content="Submit your business partnership enquiry with PMNY. No sensitive financial documents required during initial enquiry."
        />
      </Helmet>

      <PageHero
        eyebrow="PARTNERSHIP APPLICATION"
        title="Apply for Business Partnership"
        description="Complete this 5-step enquiry form to share your business interests. We do not collect Aadhaar, PAN, or bank details during this initial enquiry."
        image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-12 lg:py-16 bg-[#FAF8F2] min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Progress Stepper */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E2E8F0] shadow-xs mb-8">
            <div className="flex items-center justify-between gap-2 overflow-x-auto">
              {STEPS.map((label, idx) => {
                const isDone = idx < step;
                const isActive = idx === step;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={idx > step}
                    onClick={() => idx < step && setStep(idx)}
                    className={`flex items-center gap-2.5 shrink-0 px-3 py-2 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#081C3D] text-white'
                        : isDone
                        ? 'bg-[#EDF3FA] text-[#081C3D] hover:bg-[#D4AF37]/20 cursor-pointer'
                        : 'text-[#64748B] opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-space font-bold ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#081C3D]'
                          : isDone
                          ? 'bg-[#1256A0] text-white'
                          : 'bg-[#E2E8F0] text-[#64748B]'
                      }`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </span>
                    <span className="text-xs font-inter font-semibold hidden sm:inline">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-[#E2E8F0] shadow-sm space-y-6"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                >
                  {/* Step 1 */}
                  {step === 0 && (
                    <div className="space-y-4">
                      <h2 className="font-sora text-xl font-bold text-[#081C3D]">
                        Step 1: Personal Information
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Full Name *
                          </label>
                          <input
                            {...register('fullName')}
                            placeholder="Enter your full name"
                            className={inputClass}
                          />
                          {errors.fullName && (
                            <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Mobile Number *
                          </label>
                          <input
                            {...register('mobile')}
                            placeholder="+91 98765 43210"
                            className={inputClass}
                          />
                          {errors.mobile && (
                            <p className="text-xs text-red-600 mt-1">{errors.mobile.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            {...register('email')}
                            placeholder="you@example.com"
                            className={inputClass}
                          />
                          {errors.email && (
                            <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            City / District *
                          </label>
                          <input
                            {...register('city')}
                            placeholder="e.g., Visakhapatnam"
                            className={inputClass}
                          />
                          {errors.city && (
                            <p className="text-xs text-red-600 mt-1">{errors.city.message}</p>
                          )}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            State *
                          </label>
                          <input {...register('state')} className={inputClass} />
                          {errors.state && (
                            <p className="text-xs text-red-600 mt-1">{errors.state.message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2 */}
                  {step === 1 && (
                    <div className="space-y-4">
                      <h2 className="font-sora text-xl font-bold text-[#081C3D]">
                        Step 2: Business Interests
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Preferred Business Opportunity *
                          </label>
                          <select {...register('preferredOpportunity')} className={inputClass}>
                            <option value="">Select Opportunity</option>
                            {OPPORTUNITIES.map((o) => (
                              <option key={o.slug} value={o.name}>
                                {o.name}
                              </option>
                            ))}
                            <option value="Other / Additional Opportunity">
                              Other / Additional Opportunity
                            </option>
                          </select>
                          {errors.preferredOpportunity && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.preferredOpportunity.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Alternative Opportunity (Optional)
                          </label>
                          <select {...register('alternativeOpportunity')} className={inputClass}>
                            <option value="">None</option>
                            {OPPORTUNITIES.map((o) => (
                              <option key={o.slug} value={o.name}>
                                {o.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Preferred Industry *
                          </label>
                          <select {...register('preferredIndustry')} className={inputClass}>
                            {CATALOGUE_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                              <option key={c.id} value={c.name}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Preferred Business Location *
                          </label>
                          <input
                            {...register('preferredLocation')}
                            placeholder="Town / Area / City"
                            className={inputClass}
                          />
                          {errors.preferredLocation && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.preferredLocation.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3 */}
                  {step === 2 && (
                    <div className="space-y-4">
                      <h2 className="font-sora text-xl font-bold text-[#081C3D]">
                        Step 3: Entrepreneurial Background
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Previous Business Experience *
                          </label>
                          <select {...register('previousExperience')} className={inputClass}>
                            <option value="Aspiring / First-time Entrepreneur">
                              Aspiring / First-time Entrepreneur
                            </option>
                            <option value="1-3 Years Experience">1–3 Years Experience</option>
                            <option value="3+ Years Experience">3+ Years Experience</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Current Occupation (Optional)
                          </label>
                          <input
                            {...register('currentOccupation')}
                            placeholder="e.g., Retail, Student, Self-employed"
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                          Relevant Skills (Optional)
                        </label>
                        <input
                          {...register('relevantSkills')}
                          placeholder="e.g., Sales, Customer Service, Operations"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                          Reason for Starting a Business *
                        </label>
                        <textarea
                          rows={3}
                          {...register('reasonForStarting')}
                          placeholder="Briefly tell us about your entrepreneurial goals..."
                          className={inputClass}
                        />
                        {errors.reasonForStarting && (
                          <p className="text-xs text-red-600 mt-1">
                            {errors.reasonForStarting.message}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 4 */}
                  {step === 3 && (
                    <div className="space-y-4">
                      <h2 className="font-sora text-xl font-bold text-[#081C3D]">
                        Step 4: Business Requirements
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Preferred Starting Timeframe *
                          </label>
                          <select {...register('startingTimeframe')} className={inputClass}>
                            <option value="Immediately">Immediately</option>
                            <option value="Within 1–3 Months">Within 1–3 Months</option>
                            <option value="Within 3–6 Months">Within 3–6 Months</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                            Business Premises Availability (Optional)
                          </label>
                          <input
                            {...register('premisesAvailability')}
                            placeholder="Own / Rented / Looking for space"
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                          Support Requirements (Optional)
                        </label>
                        <input
                          {...register('supportRequirements')}
                          placeholder="How can PMNY support your setup?"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#081C3D] mb-1.5">
                          Additional Information (Optional)
                        </label>
                        <textarea
                          rows={3}
                          {...register('additionalInfo')}
                          placeholder="Any other details you would like to share..."
                          className={inputClass}
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 5 */}
                  {step === 4 && (
                    <div className="space-y-5">
                      <h2 className="font-sora text-xl font-bold text-[#081C3D]">
                        Step 5: Review &amp; Consent
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#E2E8F0] text-xs space-y-1">
                          <div className="flex items-center justify-between mb-1">
                            <strong className="text-[#081C3D]">Personal Info</strong>
                            <button
                              type="button"
                              onClick={() => setStep(0)}
                              className="inline-flex items-center gap-1 text-[#1256A0] hover:underline"
                            >
                              <Edit3 className="w-3 h-3" /> Edit
                            </button>
                          </div>
                          <p>{values.fullName}</p>
                          <p>{values.mobile}</p>
                          <p>
                            {values.city}, {values.state}
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#E2E8F0] text-xs space-y-1">
                          <div className="flex items-center justify-between mb-1">
                            <strong className="text-[#081C3D]">Business Interest</strong>
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="inline-flex items-center gap-1 text-[#1256A0] hover:underline"
                            >
                              <Edit3 className="w-3 h-3" /> Edit
                            </button>
                          </div>
                          <p>{values.preferredOpportunity}</p>
                          <p>{values.preferredIndustry}</p>
                          <p>Location: {values.preferredLocation}</p>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#EDF3FA] border border-[#1256A0]/20 flex items-start gap-2.5 text-xs text-[#101828]">
                        <ShieldAlert className="w-4 h-4 text-[#1256A0] shrink-0 mt-0.5" />
                        <span>
                          {BUSINESS_INFO.fundingDisclaimer} Submitting this application does not
                          guarantee approval.
                        </span>
                      </div>

                      <label className="flex items-start gap-2.5 text-xs text-[#101828] cursor-pointer">
                        <input type="checkbox" {...register('privacyConsent')} className="mt-0.5" />
                        <span>
                          I agree to the{' '}
                          <Link to="/privacy-policy" className="text-[#1256A0] underline">
                            Privacy Policy
                          </Link>{' '}
                          and consent to PMNY contacting me regarding my enquiry.
                        </span>
                      </label>
                      {errors.privacyConsent && (
                        <p className="text-xs text-red-600">{errors.privacyConsent.message}</p>
                      )}

                      <label className="flex items-start gap-2.5 text-xs text-[#101828] cursor-pointer">
                        <input type="checkbox" {...register('disclaimerAck')} className="mt-0.5" />
                        <span>
                          I acknowledge the{' '}
                          <Link to="/funding-disclaimer" className="text-[#1256A0] underline">
                            Funding Disclaimer
                          </Link>{' '}
                          and understand that approval is subject to company review.
                        </span>
                      </label>
                      {errors.disclaimerAck && (
                        <p className="text-xs text-red-600">{errors.disclaimerAck.message}</p>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm font-semibold text-[#081C3D] hover:bg-[#FAF8F2]"
                  >
                    <ArrowLeft className="w-4 h-4" /> Previous
                  </button>
                ) : (
                  <div />
                )}

                {step < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm hover:bg-[#1256A0]"
                  >
                    Next Step <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-xl bg-[#D4AF37] text-[#081C3D] font-sora font-bold text-sm hover:bg-[#F1D58A]"
                  >
                    Submit Application
                  </button>
                )}
              </div>
            </form>

            {/* Sidebar Help & Privacy */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-[#081C3D] text-white rounded-3xl p-6 border border-[#D4AF37]/30 space-y-4">
                <div className="flex items-center gap-2.5 text-[#F1D58A]">
                  <Lock className="w-5 h-5" />
                  <h3 className="font-sora text-base font-bold">Safe Initial Enquiry</h3>
                </div>
                <p className="font-jakarta text-xs text-slate-300 leading-relaxed">
                  We never ask for Aadhaar, PAN, or bank account details during initial online
                  applications.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#E2E8F0] space-y-4">
                <h3 className="font-sora text-base font-bold text-[#081C3D]">
                  Need Assistance?
                </h3>
                <p className="font-jakarta text-xs text-[#64748B]">
                  Speak directly with our team in Visakhapatnam for guidance on any business
                  opportunity.
                </p>
                <div className="space-y-2.5">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#FAF8F2] border border-[#E2E8F0] text-xs font-sora font-bold text-[#081C3D] hover:border-[#D4AF37]"
                  >
                    <Phone className="w-4 h-4 text-[#D4AF37]" /> {BUSINESS_INFO.phone}
                  </a>
                  <a
                    href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                      BUSINESS_INFO.defaultWhatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-sora font-bold"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp Support
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
