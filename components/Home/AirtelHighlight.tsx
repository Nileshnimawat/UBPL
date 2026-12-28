"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const AirtelHighlight = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <section className="relative w-full overflow-hidden bg-white px-6">
      <div className="max-w-7xl mx-auto py-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
          <Image
            src="/logos/airtel.png"
            alt="Airtel logo"
            width={88}
            height={88}
            className="h-20 w-20 object-contain flex-shrink-0"
          />
          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Major optical fiber project awarded by Airtel in 2025
            </h2>
            <p className="mt-1 text-gray-600 sm:text-lg">
              Large-scale fiber work across Odisha and West Bengal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="airtel-project-details"
            className="self-start sm:self-center inline-flex items-center gap-2 cursor-pointer rounded-lg border border-blue-800 px-5 py-2.5 font-semibold text-blue-800 transition-colors hover:bg-blue-800 hover:text-white"
          >
            {isOpen ? "Hide details" : "See the project"}
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Project details, opened by the button */}
        <div
          id="airtel-project-details"
          inert={!isOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="pt-6 sm:pl-28 max-w-5xl">
              <p className="text-gray-700 text-base lg:text-lg leading-relaxed">
                In 2025, Airtel awarded UBPL a major optical fiber cable (OFC)
                project covering Odisha and West Bengal. The work focuses on
                laying fiber that strengthens network connectivity across both
                states. UBPL brings its own HDD machines for underground cable
                laying, along with blowing, splicing, and OTDR testing
                equipment. The project builds on our earlier OFC work for Tata
                Projects and Sterlite Technologies, and it is an important step
                in our growth in eastern India.
              </p>
              <Link
                href="/projects"
                className="mt-4 inline-block font-semibold text-blue-800 underline underline-offset-4 hover:text-orange-600"
              >
                View all projects
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Light signal travelling through a fiber line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 bg-gray-200"
      >
        <div className="fiber-signal h-full w-1/4 bg-gradient-to-r from-transparent via-orange-500 to-transparent motion-reduce:hidden" />
      </div>
    </section>
  );
};

export default AirtelHighlight;
