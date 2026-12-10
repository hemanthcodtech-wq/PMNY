import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { BUSINESS_INFO } from '../../data/businessData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#081C3D] text-slate-300 border-t border-[#D4AF37]/30 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 */}
          <div className="space-y-4">
            <BrandLogo variant="light" showSubtext />
            <p className="text-sm font-medium text-[#F1D58A]">{BUSINESS_INFO.tagline}</p>
            <p className="text-xs leading-relaxed text-slate-300">
              {BUSINESS_INFO.companyName} connects aspiring entrepreneurs with suitable business
              opportunities and company-funded business support, subject to eligibility and company
              approval.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-sora text-sm font-bold text-white uppercase tracking-wider mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#F1D58A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F1D58A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/opportunities" className="hover:text-[#F1D58A] transition-colors">
                  Business Opportunities
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#F1D58A] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/partnership" className="hover:text-[#F1D58A] transition-colors">
                  Partnership
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-sora text-sm font-bold text-white uppercase tracking-wider mb-4">
              Support &amp; Enquiries
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/apply" className="hover:text-[#F1D58A] transition-colors">
                  Apply Now
                </Link>
              </li>
              <li>
                <Link to="/business-support" className="hover:text-[#F1D58A] transition-colors">
                  Business Support
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#F1D58A] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F1D58A] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="font-sora text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#F1D58A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                    BUSINESS_INFO.defaultWhatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F1D58A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  WhatsApp: {BUSINESS_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-start gap-2 hover:text-[#F1D58A] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address.full}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Funding Disclaimer */}
        <div className="mt-10 p-4 rounded-xl bg-[#030D20]/80 border border-[#D4AF37]/25 text-xs text-slate-300 leading-relaxed">
          <strong className="text-[#F1D58A]">Funding Disclaimer:</strong>{' '}
          {BUSINESS_INFO.fundingDisclaimer} {BUSINESS_INFO.extendedDisclaimer}
        </div>

        <div className="gold-hairline my-8 opacity-40" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.companyName} ({BUSINESS_INFO.brandName}). All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#F1D58A] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#F1D58A] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/funding-disclaimer" className="hover:text-[#F1D58A] transition-colors">
              Funding Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
