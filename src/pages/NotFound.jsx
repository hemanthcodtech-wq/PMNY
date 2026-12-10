import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | PMNY</title>
      </Helmet>
      <section className="pt-40 pb-28 bg-[#FAF8F2] text-center px-4">
        <span className="font-space text-6xl font-extrabold text-[#D4AF37]">404</span>
        <h1 className="font-sora text-3xl font-extrabold text-[#081C3D] mt-3">Page Not Found</h1>
        <p className="font-jakarta text-sm text-[#64748B] mt-2">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4 text-[#D4AF37]" /> Back to Home
        </Link>
      </section>
    </>
  );
}
