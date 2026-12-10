import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_QUICK_OPTIONS } from '../../data/businessData';

export default function WhatsAppAssistant() {
  const [open, setOpen] = useState(false);

  const openWhatsApp = (message) => {
    const url = `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40">
      {open && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#E2E8F0] overflow-hidden">
          <div className="bg-[#081C3D] text-white p-4 flex items-center justify-between">
            <div>
              <h4 className="font-sora text-sm font-bold text-white">
                PMNY WhatsApp Enquiry Assistant
              </h4>
              <p className="text-[11px] text-[#F1D58A] mt-0.5">
                Select a topic to message our team on WhatsApp
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp assistant"
              className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 space-y-2 max-h-80 overflow-y-auto bg-[#FAF8F2]">
            {WHATSAPP_QUICK_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => openWhatsApp(opt.message)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#D4AF37] hover:bg-[#EDF3FA] transition-all flex items-center justify-between group"
              >
                <span className="text-xs font-medium text-[#101828]">{opt.label}</span>
                <Send className="w-3.5 h-3.5 text-[#1256A0] group-hover:text-[#D4AF37] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Open WhatsApp Enquiry Assistant"
        className="w-13 h-13 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform flex items-center justify-center border-2 border-white"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
}
