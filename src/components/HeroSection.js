import React from 'react';
import { Download } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-red-500 to-red-600 text-white">
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4">
              Stay Connected<br />
              Stay Social<br />
              Stay You!
            </h1>
            <p className="text-base lg:text-lg text-white/90 font-extrabold max-w-lg leading-relaxed">
              A place where friendships grow, communities thrive, and moments turn into unforgettable experiences...
            </p>
            <button className="bg-white text-red-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition inline-flex items-center space-x-2">
              <span>Get Started</span>
              <Download className="w-5 h-5" />
            </button>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="relative z-10">
              <img 
                src="images/mock11.png" 
                alt="MyBindle App Preview" 
                className="relative translate-y-12 md:translate-y-20 w-[400px] h-auto" 
              />
              <div className="absolute top-[30%] left-[-22%] animate-slideInLeft">
                <div className="bg-white text-gray-800 px-4 py-2 rounded-full shadow-lg flex items-center space-x-2">
                  <span className="text-xl">🔥</span>
                  <span className="font-semibold">Seamless Connections</span>
                </div>
              </div>
              <div className="absolute bottom-[7%] right-[-18%] animate-slideInRight animation-delay-1000">
                <div className="bg-white text-gray-800 px-4 py-2 rounded-full shadow-lg flex items-center space-x-2">
                  <span className="text-xl">🌍</span>
                  <span className="font-semibold">Discover & Explore</span>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-red-400/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-100px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(100px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-slideInRight { animation: slideInRight 0.8s ease-out forwards; }
        .animation-delay-1000 { animation-delay: 0.5s; opacity: 0; }
      `}</style>
    </section>
  );
}