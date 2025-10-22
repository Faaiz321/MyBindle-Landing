import React from 'react';
import { Download } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-red-500 to-red-600 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src="images/logo.png" alt="Logo" className="w-12 h-12" />
            <span className="text-xl font-bold text-white">MyBindle</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-white hover:text-white/80 transition">Features</a>
            <a href="#how-to" className="text-white hover:text-white/80 transition">How It Works</a>
            <a href="#testimonials" className="text-white hover:text-white/80 transition">Testimonials</a>
            <button className="bg-white text-red-500 px-6 py-2 rounded-lg hover:bg-gray-100 transition font-semibold">
              Download
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}