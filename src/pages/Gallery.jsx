import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery | PMNY</title>
      </Helmet>
      <section className="pt-36 pb-24 bg-[#FAF8F2] min-h-[70vh] flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0]">
            PMNY GALLERY
          </span>
          <h1 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D]">
            Company Gallery Coming Soon
          </h1>
          <p className="font-jakarta text-sm text-[#64748B]">
            Genuine photographs of PMNY events, entrepreneur meetings, and approved business setups
            will be published here.
          </p>
          <Link
            to="/contact"
            className="inline-block mt-4 px-6 py-3 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </>
  );
}
