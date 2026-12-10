import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessData';

export default function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#030D20] border-t border-[#D4AF37]/30 px-2 py-2 grid grid-cols-3 gap-2">
      <a
        href={BUSINESS_INFO.phoneHref}
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/10 text-white text-xs font-semibold"
      >
        <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
        CALL US
      </a>
      <a
        href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
          BUSINESS_INFO.defaultWhatsappMessage
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        WHATSAPP
      </a>
      <Link
        to="/apply"
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#D4AF37] text-[#081C3D] text-xs font-bold"
      >
        <FileText className="w-3.5 h-3.5" />
        APPLY NOW
      </Link>
    </div>
  );
}
