import React from 'react';

export default function FinalCtaSection() {
  return (
    <section className="bg-gradient-to-r from-red-500 to-red-600 h-[500px] text-white py-16 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between">
      <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
          Join the fun Download <br /> MyBindle Now!
        </h2>
        <p className="text-white/90 mb-8 font-extrabold text-lg">
         Your Social Network, Your Way Download MyBindle Now
        </p>
        <button className="bg-white text-red-500 font-semibold px-6 py-3 rounded-lg shadow hover:bg-red-100 transition">
          Download Now
        </button>
      </div>
      <div className="md:w-1/2 flex justify-center md:justify-end items-end gap-6 relative translate-y-12 md:translate-y-9">
        <div className="w-60 md:w-60">
          <img src="images/mock5 (2).png" alt="Payment Methods Mockup" className="rounded-3xl border-gray-200" />
        </div>
        <div className="w-48 md:w-72">
          <img src="images/mock4.png" alt="Thank You Mockup" className="rounded-3xl border-gray-200" />
        </div>
      </div>
    </section>
  );
}