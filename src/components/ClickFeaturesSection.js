import React from 'react';
import { Video, Bell, Users } from 'lucide-react';

const clickFeatures = [
  { icon: <Video className="text-gray-700 w-6 h-6" />, title: "Short Videos & Reels", description: "Share engaging..." },
  { icon: <Bell className="text-yellow-500 w-6 h-6" />, title: "Smart Notifications", description: "Stay updated..." },
  { icon: <Users className="text-blue-500 w-6 h-6" />, title: "Interest-Based Communities", description: "Join groups..." }
];

export default function ClickFeaturesSection() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <img src="images/mok2.png" alt="App Mockup" className="w-full max-w-lg mx-auto" />
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Where Every Click<br />Sparks a Connection!
            </h2>
            <p className="text-gray-600 font-extrabold text-lg">
            A small act of kindness today can create a lifetime of impact for someone in need.
                Give from the heart and change a life!
            </p>
            <div className="space-y-5">
              {clickFeatures.map((f, i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition text-center">
                  <div className="flex items-center gap-3 mb-2">
                    {f.icon}
                    <h3 className="font-semibold text-lg text-gray-800">{f.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm pl-9">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}