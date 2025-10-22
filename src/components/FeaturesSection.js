import React from 'react';
import { Flame, Share2, MessageCircle, Lock, Compass, Briefcase } from 'lucide-react';

const features = [
  { icon: <Flame className="text-orange-500 w-6 h-6" />, title: "Seamless Connections", description: "Stay in touch..." },
  { icon: <Share2 className="text-blue-500 w-6 h-6" />, title: "Share Your Story", description: "Upload photos..." },
  { icon: <MessageCircle className="text-gray-500 w-6 h-6" />, title: "Real-Time Chat", description: "Whether it's a DM..." },
  { icon: <Lock className="text-yellow-600 w-6 h-6" />, title: "Privacy First", description: "Your data, your control..." },
  { icon: <Compass className="text-indigo-500 w-6 h-6" />, title: "Discover & Explore", description: "Find trending content..." },
  { icon: <Briefcase className="text-brown-600 w-6 h-6" />, title: "Grow Your Business", description: "Use our platform..." }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-4 mt-6">
          Features That Keep You Hooked
        </h2>
        <p className="text-center text-gray-600 mb-12 font-extrabold max-w-2xl mx-auto">
          Meet, Chat, Share - Anytime, Anywhere!
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition text-center">
              <div className="flex justify-center mb-3">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}