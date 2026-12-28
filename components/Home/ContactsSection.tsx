"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const ContactsSection = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white border-t border-gray-200 py-14 lg:py-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side */}
          <div
            className={`relative transition-all duration-800 ease-out ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Contact us
            </h2>
            <div className="w-14 h-1 bg-orange-500 mt-4 mb-8 rounded-full"></div>

            {/* Decorative Quote */}
            <div className="bg-white/60 backdrop-blur-sm p-5 sm:p-6 rounded-xl border-l-4 border-blue-600 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <p className="text-gray-700 italic font-medium text-sm sm:text-base">
                &ldquo;Ready to connect and collaborate on your next infrastructure project&rdquo;
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div
            className={`space-y-8 transition-all duration-800 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
            style={{ transitionDelay: "0.2s" }}
          >
            {/* Contact Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-gray-100">
              {/* Header */}
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center mb-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
                  <h2 className="text-blue-600 text-sm sm:text-lg font-bold tracking-wide uppercase">
                    Office Address
                  </h2>
                </div>
                <h3 className="text-gray-800 text-xl sm:text-2xl font-semibold">
                  Utishta Bharata Private Limited
                </h3>
              </div>

              {/* Address */}
              <div className="text-gray-600 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                <div className="flex items-start mb-4">
                  <div className="w-5 h-5 bg-blue-500 rounded-full mr-3 mt-1 flex-shrink-0"></div>
                  <div>
                    <p className="mb-1 font-medium">
                      House No 133, Scheme No 114 Part 1, Vijay Nagar,
                    </p>
                    <p className="font-medium">
                      Indore, Madhya Pradesh – 452010, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start mb-4">
                  <div className="w-5 h-5 bg-blue-500 rounded-full mr-3 mt-1 flex-shrink-0"></div>
                  <div>
                    <p className="font-medium">
                      Phone: Mr. Alok Ranjan – 7869977333
                    </p>
                    <p className="font-medium">
                      Ms. Archana Ranjan – 9131036202
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-5 sm:p-6 rounded-xl">
                <div className="flex items-center mb-2">
                  <div className="w-5 h-5 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 font-medium">Email Id:</p>
                </div>
                <a
                  href="mailto:utishtabpl@utishtabpl.com"
                  className="text-blue-600 hover:text-blue-700 transition-colors duration-300 text-sm sm:text-lg font-semibold ml-8 hover:underline break-all"
                >
                  utishtabpl@utishtabpl.com
                </a>
              </div>

              {/* CTA Button */}
              <div className="mt-6 sm:mt-8">
                <Link
                  href="/contact"
                  className="block w-full text-center bg-gradient-to-r from-blue-700 to-blue-800 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl hover:from-orange-600 hover:to-blue-800 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactsSection;
