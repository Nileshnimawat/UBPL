import { CheckCircle } from "lucide-react";

const reasons : string[] = [
  "Proven expertise in telecom, civil, and electrical infrastructure across multiple states.",
  "Timely project execution with a commitment to quality deliverables.",
  "Diversified verticals: OFC, solar, gas pipelines, and roads.",
  "Associated with industry leaders like Airtel, Jio, Indus Towers, Tata Projects, L&T, and Sterlite Technologies.",
  "Driven by a team of experienced professionals with over 10-15 years in the field.",
];

const WhyChooseUs = () => {
  return (
    <section className="w-full bg-blue-50 py-14 lg:py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 md:gap-10">
        <div className="md:w-1/3">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Why choose us
          </h2>
          <div className="w-14 h-1 bg-orange-500 mt-4 rounded-full"></div>
        </div>

        <ul className="md:w-2/3 divide-y divide-blue-200">
          {reasons.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
            >
              <CheckCircle className="w-6 h-6 mt-0.5 flex-shrink-0 text-blue-700" />
              <p className="text-gray-800 text-base lg:text-lg leading-relaxed">
                {reason}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhyChooseUs;
