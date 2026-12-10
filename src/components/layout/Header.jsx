import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sprout,
  ShoppingBag,
  Sparkles,
  Cpu,
  Factory,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { BUSINESS_INFO } from '../../data/businessData';
import { OPPORTUNITIES } from '../../data/opportunitiesData';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Opportunities', path: '/opportunities', hasMega: true },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'Partnership', path: '/partnership' },
  { name: 'Contact Us', path: '/contact' },
];

const MEGA_CATEGORIES = [
  {
    title: 'Agriculture & Farming',
    icon: Sprout,
    items: OPPORTUNITIES.filter((o) => o.category === 'Agriculture & Farming'),
  },
  {
    title: 'Fashion & Lifestyle',
    icon: ShoppingBag,
    items: OPPORTUNITIES.filter((o) => o.category === 'Fashion & Lifestyle'),
  },
  {
    title: 'Beauty & Personal Care',
    icon: Sparkles,
    items: OPPORTUNITIES.filter((o) => o.category === 'Beauty & Personal Care'),
  },
  {
    title: 'Retail & Electronics',
    icon: Cpu,
    items: OPPORTUNITIES.filter((o) => o.category === 'Retail & Electronics'),
  },
  {
    title: 'Manufacturing & Services',
    icon: Factory,
    items: OPPORTUNITIES.filter((o) => o.category === 'Manufacturing & Essential Services'),
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  const useTransparent = isHome && !scrolled && !megaOpen;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Information Bar */}
      <div
        className={`hidden lg:block border-b transition-colors duration-300 ${
          useTransparent
            ? 'bg-[#030D20]/70 backdrop-blur-md border-white/10 text-slate-200'
            : 'bg-[#030D20] border-white/10 text-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between text-xs font-inter">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              Visakhapatnam, Andhra Pradesh
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#F1D58A] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              {BUSINESS_INFO.phone}
            </a>
            <a
              href={BUSINESS_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#F1D58A] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              {BUSINESS_INFO.email}
            </a>
          </div>

          <a
            href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
              BUSINESS_INFO.defaultWhatsappMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F1D58A] hover:text-white transition-colors font-medium"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp Enquiry
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          useTransparent
            ? 'bg-transparent text-white'
            : 'bg-white/95 backdrop-blur-md text-[#081C3D] shadow-sm border-b border-[#E2E8F0]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 lg:h-20 flex items-center justify-between">
          <Link to="/" aria-label="PMNY Home" className="shrink-0">
            <BrandLogo variant={useTransparent ? 'light' : 'dark'} showSubtext />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

              if (link.hasMega) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <Link
                      to={link.path}
                      className={`group inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'text-[#D4AF37]'
                          : useTransparent
                          ? 'text-white/90 hover:text-[#F1D58A]'
                          : 'text-[#101828] hover:text-[#1256A0]'
                      }`}
                    >
                      {link.name}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </Link>

                    {/* Mega Menu */}
                    {megaOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[780px]">
                        <div className="bg-white text-[#101828] rounded-2xl shadow-2xl border border-[#E2E8F0] p-6 grid grid-cols-3 gap-5">
                          {MEGA_CATEGORIES.map((cat) => {
                            const Icon = cat.icon;
                            return (
                              <div key={cat.title} className="space-y-2.5">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#081C3D] border-b border-[#E2E8F0] pb-1.5">
                                  <Icon className="w-4 h-4 text-[#D4AF37]" />
                                  {cat.title}
                                </div>
                                <ul className="space-y-1.5">
                                  {cat.items.map((item) => (
                                    <li key={item.slug}>
                                      <Link
                                        to={`/opportunities/${item.slug}`}
                                        className="text-xs text-[#64748B] hover:text-[#081C3D] hover:translate-x-0.5 transition-all inline-flex items-center gap-1"
                                      >
                                        <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                                        {item.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                          <div className="bg-[#081C3D] text-white rounded-xl p-4 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] uppercase tracking-widest text-[#F1D58A] font-semibold">
                                20+ Opportunities
                              </span>
                              <h4 className="font-sora text-sm font-bold mt-1">
                                Explore Full Catalogue
                              </h4>
                              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                                Discover all available sectors or contact us for additional options.
                              </p>
                            </div>
                            <Link
                              to="/opportunities"
                              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F1D58A] hover:text-white"
                            >
                              View All Opportunities <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-2 text-sm font-medium transition-colors group ${
                    active
                      ? 'text-[#D4AF37]'
                      : useTransparent
                      ? 'text-white/90 hover:text-[#F1D58A]'
                      : 'text-[#101828] hover:text-[#1256A0]'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#D4AF37] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/opportunities"
              data-cursor="EXPLORE"
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                useTransparent
                  ? 'border border-white/25 text-white hover:bg-white/10'
                  : 'border border-[#081C3D]/20 text-[#081C3D] hover:bg-[#EDF3FA]'
              }`}
            >
              Explore Opportunities
            </Link>
            <Link
              to="/apply"
              data-cursor="APPLY"
              className="px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide bg-[#D4AF37] text-[#081C3D] hover:bg-[#F1D58A] transition-all shadow-sm"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              useTransparent ? 'text-white hover:bg-white/10' : 'text-[#081C3D] hover:bg-slate-100'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[72px] z-40 bg-[#030D20] text-white flex flex-col justify-between p-6 overflow-y-auto lg:hidden">
          <nav className="flex flex-col gap-2 mt-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="py-3.5 px-4 rounded-xl text-lg font-sora font-semibold border-b border-white/10 hover:bg-white/5 hover:text-[#F1D58A] transition-colors flex items-center justify-between"
              >
                {link.name}
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </Link>
            ))}
            <Link
              to="/business-support"
              className="py-3.5 px-4 rounded-xl text-lg font-sora font-semibold border-b border-white/10 hover:bg-white/5 hover:text-[#F1D58A] transition-colors flex items-center justify-between"
            >
              Funding &amp; Business Support
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </Link>
            <Link
              to="/faqs"
              className="py-3.5 px-4 rounded-xl text-lg font-sora font-semibold border-b border-white/10 hover:bg-white/5 hover:text-[#F1D58A] transition-colors flex items-center justify-between"
            >
              FAQs
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </Link>
          </nav>

          <div className="space-y-3 pt-6">
            <Link
              to="/apply"
              className="block w-full text-center py-3.5 rounded-xl bg-[#D4AF37] text-[#081C3D] font-bold text-sm"
            >
              Apply Now
            </Link>
            <Link
              to="/opportunities"
              className="block w-full text-center py-3.5 rounded-xl border border-white/20 text-white font-semibold text-sm"
            >
              Explore Opportunities
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
