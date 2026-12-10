import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function SuccessStories() {
  return (
    <>
      <Helmet>
        <title>Success Stories | PMNY</title>
      </Helmet>
      <section className="pt-36 pb-24 bg-[#FAF8F2] min-h-[70vh] flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-xs font-inter font-bold tracking-[0.2em] uppercase text-[#1256A0]">
            ENTREPRENEUR STORIES
          </span>
          <h1 className="font-sora text-3xl sm:text-4xl font-extrabold text-[#081C3D]">
            Success Stories Coming Soon
          </h1>
          <p className="font-jakarta text-sm text-[#64748B]">
            Verified entrepreneur journeys and partnership outcomes will be published here once
            genuine stories and partner permissions are confirmed.
          </p>
          <Link
            to="/opportunities"
            className="inline-block mt-4 px-6 py-3 rounded-xl bg-[#081C3D] text-white font-sora font-bold text-sm"
          >
            Explore Business Opportunities
          </Link>
        </div>
      </section>
    </>
  );
}
