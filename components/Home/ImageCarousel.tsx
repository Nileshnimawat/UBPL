"use client";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "../../src/components/ui/carousel";

const images: string[] = ["/carousel/slide1.jpg", "/carousel/slide3.jpg"];

export default function ImageCarousel() {
  return (
    <section className="relative w-full overflow-hidden">
      <Carousel
        plugins={[Autoplay({ delay: 5000 })]}
        opts={{ loop: true, duration: 30 }}
        className="w-full"
      >
        <CarouselContent>
          {images.map((src, index) => (
            <CarouselItem
              key={src}
              className="relative w-full h-[70vh] min-h-[460px] lg:h-[80vh]"
            >
              <Image
                src={src}
                alt="Engineers reviewing plans at a project site"
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Dark layer so the text stays readable on every photo */}
        <div className="pointer-events-none absolute inset-0 bg-blue-950/65 sm:bg-transparent sm:bg-gradient-to-r sm:from-blue-950/90 sm:via-blue-950/60 sm:to-blue-950/10" />

        <div className="pointer-events-none absolute inset-0 flex items-center">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-16 xl:px-6">
            <h1 className="max-w-2xl text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white text-balance">
              Building the networks and infrastructure India runs on
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg text-blue-50 leading-relaxed">
              Optical fiber, telecom, civil, gas pipeline, and solar projects,
              delivered by Utishta Bharata Private Limited since 2017.
            </p>
            <div className="pointer-events-auto mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-700"
              >
                View our projects
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-white/70 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-blue-900"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>

        <CarouselPrevious className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-10" />
        <CarouselNext className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-10" />
      </Carousel>
    </section>
  );
}
