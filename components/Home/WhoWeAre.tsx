const WhoWeAre = () => {
  return (
    <section className="w-full bg-white py-14 lg:py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-6 md:gap-10">
        <div className="w-full md:w-1/3">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Who we are
          </h2>
          <div className="w-14 h-1 bg-orange-500 mt-4 rounded-full"></div>
        </div>

        <div className="w-full md:w-2/3 text-gray-700 text-base lg:text-lg leading-relaxed">
          <p className="mb-4">
            <strong className="text-blue-800">Utishta Bharata Private Limited (UBPL)</strong> is a leading civil and telecommunication infrastructure company with operations spanning across Madhya Pradesh, Uttar Pradesh, Bihar, Chhattisgarh, Odisha, Jharkhand, and West Bengal.
          </p>
          <p>
            Established in 2017, UBPL has successfully built a reputation for delivering high-quality projects in telecom infrastructure, optical fiber cable (OFC), civil and electrical construction, gas pipelines, roads, and buildings. Despite tough competition, the company has grown significantly since its founding.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
