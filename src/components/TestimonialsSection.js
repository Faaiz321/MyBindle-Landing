import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      text: "MyBindle has completely transformed the way I manage my social media. The scheduling feature saves me hours every week!",
      author: "Sarah Johnson",
      role: "Content Creator",
      rating: 5
    },
    {
      text: "The analytics provided by MyBindle are incredibly detailed. I now understand my audience better than ever before.",
      author: "Michael Chen",
      role: "Digital Marketer",
      rating: 5
    },
    {
      text: "Managing multiple accounts used to be a nightmare, but MyBindle makes it so simple. Highly recommend!",
      author: "Emily Rodriguez",
      role: "Social Media Manager",
      rating: 5
    },
    {
      text: "The best social media management tool I've ever used. Intuitive, powerful, and saves me so much time!",
      author: "David Park",
      role: "Influencer",
      rating: 5
    },
    {
      text: "Customer support is amazing and the features are constantly improving. Worth every penny!",
      author: "Jessica Williams",
      role: "Brand Manager",
      rating: 5
    },
    {
      text: "Game changer for my business! The automation features have doubled my productivity.",
      author: "Robert Taylor",
      role: "Entrepreneur",
      rating: 5
    }
  ];

  const testimonialsPerPage = 3;
  const maxIndex = Math.max(0, testimonials.length - testimonialsPerPage);

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-4">
          What Our Users Say
        </h2>

        <div className="relative mt-10">
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>

          {/* Testimonials Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (100 / testimonialsPerPage)}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 px-4"
                  style={{ width: `${100 / testimonialsPerPage}%` }}
                >
                  <div className="bg-gray-50 p-6 rounded-xl h-full shadow-md hover:shadow-lg transition">
                    <div className="flex space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4">{testimonial.text}</p>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.author}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition ${
                  currentIndex === index ? 'bg-red-500 w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}