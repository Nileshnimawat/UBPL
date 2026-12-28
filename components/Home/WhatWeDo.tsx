import Image from "next/image";
import Link from "next/link";

interface serviceTypes {
  title: string;
  image: string;
  span: string;
}

const services: Array<serviceTypes> = [
  { title: "Optical Fiber Cable (OFC)", image: "/footer/2.jpeg", span: "lg:col-span-3" },
  { title: "Telecom Infrastructure", image: "/Service/telecom.jpg", span: "lg:col-span-3" },
  { title: "Civil & Electrical Construction", image: "/Service/Civil.jpg", span: "lg:col-span-2" },
  { title: "Gas Pipelines", image: "/Service/gas.jpg", span: "lg:col-span-2" },
  { title: "Solar Projects", image: "/Service/solar.jpg", span: "sm:col-span-2 lg:col-span-2" },
];

const WhatWeDo = () => {
  return (
    <section className="w-full bg-white py-14 lg:py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
          What we do
        </h2>
        <div className="w-14 h-1 bg-orange-500 mt-4 rounded-full"></div>
        <p className="mt-5 max-w-2xl text-gray-700 text-base lg:text-lg leading-relaxed">
          Our diverse verticals span across telecom, construction, and energy to
          serve India&apos;s growing infrastructure needs.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {services.map((item) => (
            <Link
              key={item.title}
              href="/services"
              className={`group relative block h-52 lg:h-64 overflow-hidden rounded-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${item.span}`}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/30 to-transparent" />
              <h3 className="absolute bottom-0 left-0 p-5 text-xl lg:text-2xl font-bold text-white">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
