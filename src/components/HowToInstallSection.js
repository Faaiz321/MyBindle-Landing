import React from 'react';

export default function HowToInstallSection() {
  return (
    <section id="how-to" className="bg-gray-50 py-16 px-4 text-center">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-3">How to Install Our App</h2>
      <p className="text-gray-600 font-extrabold mb-12">
           Getting started is quick and easy! Follow these simple steps to install
        and start using MyBindle today.
      </p>
      <div className="flex flex-col md:flex-row justify-center items-start gap-8 max-w-5xl mx-auto">
        {[
          { num: "01", title: "Download", desc: "Open Play Store or App Store" },
          { num: "02", title: "Install App", desc: "The app will install automatically." },
          { num: "03", title: "Ready to Use", desc: "Sign up or log in to start exploring!" }
        ].map((step, i) => (
          <div key={i} className="flex-1">
            <div className={`text-${i === 0 ? 'red-500' : 'gray-900'} text-2xl font-bold mb-2`}>
              {step.num}
            </div>
            <div className="w-full h-[1px] bg-gray-300 mb-6"></div>
            <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}