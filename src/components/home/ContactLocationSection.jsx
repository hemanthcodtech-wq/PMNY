import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ExternalLink, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessData';
import { OPPORTUNITIES } from '../../data/opportunitiesData';

export default function ContactLocationSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details & Embedded Google Map */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0] mb-2">
                <span className="w-6 h-[2px] bg-[#D4AF37]" />
                CONTACT &amp; LOCATION
              </div>
              <h2 className="font-sora text-3xl font-extrabold text-[#081C3D]">
                Connect With PMNY in Visakhapatnam
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="p-4 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#D4AF37] transition-colors flex items-start gap-3"
              >
                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-[#64748B] block">Phone</span>
                  <span className="font-sora text-sm font-bold text-[#081C3D]">
                    {BUSINESS_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                  BUSINESS_INFO.defaultWhatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#D4AF37] transition-colors flex items-start gap-3"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-[#64748B] block">WhatsApp</span>
                  <span className="font-sora text-sm font-bold text-[#081C3D]">
                    {BUSINESS_INFO.phone}
                  </span>
                </div>
              </a>
            </div>

            <a
              href={BUSINESS_INFO.emailHref}
              className="p-4 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#D4AF37] transition-colors flex items-start gap-3"
            >
              <Mail className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="text-xs text-[#64748B] block">Email</span>
                <span className="font-sora text-sm font-bold text-[#081C3D] break-all">
                  {BUSINESS_INFO.email}
                </span>
              </div>
            </a>

            <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-[#64748B] block">Office Address</span>
                  <p className="font-jakarta text-sm font-medium text-[#081C3D] mt-0.5">
                    {BUSINESS_INFO.address.full}
                  </p>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-xl overflow-hidden border border-[#E2E8F0] h-52 bg-[#EDF3FA]">
                <iframe
                  title="PMNY Office Location – Dondaparthy, Visakhapatnam"
                  src="https://www.google.com/maps?q=Bhupathi+Surya+Central+Mall+Dondaparthy+Visakhapatnam+Andhra+Pradesh+India&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                href="https://maps.google.com/?q=Bhupathi+Surya+Central+Mall+Dondaparthy+Visakhapatnam"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-sora font-bold text-[#1256A0] hover:underline"
              >
                Get Directions on Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Full Contact Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2E8F0] shadow-sm">
              <h3 className="font-sora text-xl font-bold text-[#081C3D] mb-2">
                Send an Enquiry
              </h3>
              <p className="text-xs text-[#64748B] mb-6">
                Share your details and our team will reach out to discuss your business interests.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-[#EDF3FA] border border-[#1256A0]/20 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#1256A0] mx-auto" />
                  <h4 className="font-sora font-bold text-[#081C3D]">Enquiry Received</h4>
                  <p className="text-xs text-[#64748B]">
                    Thank you for contacting PMNY. Our team will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      className="w-full rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number *"
                      className="w-full rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      className="w-full rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="City / District *"
                      className="w-full rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <select
                    defaultValue=""
                    className="w-full rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="">Interested Business Opportunity (Optional)</option>
                    {OPPORTUNITIES.map((o) => (
                      <option key={o.slug} value={o.name}>
                        {o.name}
                      </option>
                    ))}
                    <option value="Other">Other / General Enquiry</option>
                  </select>
                  <textarea
                    rows={4}
                    required
                    placeholder="Your message or questions *"
                    className="w-full rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                  <label className="flex items-start gap-2 text-xs text-[#64748B] cursor-pointer">
                    <input type="checkbox" required className="mt-0.5" />
                    <span>
                      I agree to the{' '}
                      <Link to="/privacy-policy" className="text-[#1256A0] underline">
                        Privacy Policy
                      </Link>{' '}
                      and consent to PMNY contacting me regarding my enquiry.
                    </span>
                  </label>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm hover:bg-[#1256A0] transition-colors"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
