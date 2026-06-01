import React from "react";
import { Link } from "react-router-dom";

const FarmersPage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-leher-dark text-white py-24 sm:py-32">
        <div className="absolute inset-0">
          <img
            src="https://lifebeyondnumbers.b-cdn.net/wp-content/uploads/2022/11/modern-farming-technology.jpg"
            alt="Drone over a farm"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-leher-dark/70 to-leher-green/50"></div>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold drop-shadow-lg">
            Revolutionize Your Farming with Drone Spraying
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-200">
            Increase crop yield, reduce manual labor, and save resources with
            Leher's advanced drone agricultural services.
          </p>
          <Link
            to="/contact-us"
            className="mt-10 inline-block bg-leher-accent text-leher-dark font-bold py-4 px-10 rounded-full shadow-lg hover:opacity-90 transition-transform transform hover:scale-105 duration-300"
          >
            Book a Drone Spray
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-[#f5f5dc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-leher-green">
              The Future of Farming is Here
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Adopting drone technology is a smart investment in the future of
              your farm, providing tangible benefits that boost your bottom line.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <BenefitCard
              title="Increased Efficiency"
              description="Cover up to 10 acres per hour, significantly faster than manual spraying."
            />
            <BenefitCard
              title="Water & Chemical Savings"
              description="Precision spraying uses up to 90% less water and 30-40% fewer chemicals."
            />
            <BenefitCard
              title="Improved Crop Health"
              description="Uniform application prevents overuse of chemicals and ensures all plants receive equal treatment."
            />
            <BenefitCard
              title="Reduced Labor Costs"
              description="Automate the spraying process and reduce the need for manual labor, saving time and money."
            />
            <BenefitCard
              title="Enhanced Safety"
              description="Avoid direct exposure to harmful pesticides and chemicals, ensuring a safer working environment."
            />
            <BenefitCard
              title="Data-Driven Farming"
              description="Drones can also be used for crop monitoring, providing valuable insights for better farm management."
            />
          </div>
        </div>
      </section>

      {/* Crops Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-leher-green mb-10">
            Types of crops for drone spraying
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {crops.map((crop) => (
              <div
                key={crop.name}
                className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group"
              >
                <img
                  src={crop.image}
                  alt={crop.name}
                  className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="p-2 text-center font-semibold text-leher-dark">
                  {crop.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Drone Solution Steps */}
      <section className="py-20 bg-[#f5f5dc]">
        <div className="container mx-auto px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-leher-green mb-12">
            How Leher’s Drone Solution Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow hover:shadow-md transition p-6 text-center"
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="mx-auto rounded-lg mb-4 h-40 object-cover"
                />
                <h3 className="text-xl font-bold text-leher-green mb-2">
                  0{index + 1}
                </h3>
                <h4 className="text-lg font-semibold text-leher-dark">
                  {step.title}
                </h4>
                <p className="text-slate-600 mt-2">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-28 bg-[#f5f5dc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-leher-green">
                Our Simple 3-Step Process
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Getting started with Leher's drone services is easy and
                hassle-free.
              </p>
              <div className="mt-12">
                <StepItem
                  number="1"
                  title="Consultation & Booking"
                  description="Contact us to discuss your farm's specific needs. We'll help you schedule a service at your convenience."
                />
                <StepItem
                  number="2"
                  title="On-Site Operation"
                  description="Our certified pilot arrives with the equipment, maps your field, and carries out the spraying with precision."
                />
                <StepItem
                  number="3"
                  title="Post-Service Report"
                  description="Receive a detailed report of the operation, including area covered and materials used, for your records."
                  isLast
                />
              </div>
            </div>
            <div className="mt-10 lg:mt-0 lg:order-1 flex justify-center">
              <img
                className="rounded-xl w-full max-w-lg object-contain mx-auto"
                src="https://framerusercontent.com/images/9OoECG5JOgCiMLw4QQuTcN3Vod4.png?scale-down-to=1024"
                alt="Drone spraying a field"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-leher-green">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to Boost Your Farm's Productivity?
          </h2>
          <p className="mt-4 text-lg text-leher-light-green max-w-2xl mx-auto">
            Join hundreds of progressive farmers who are leveraging technology
            for better results.
          </p>
          <div className="mt-8">
            <Link
              to="/contact-us"
              className="inline-block bg-white text-leher-green font-bold py-4 px-10 rounded-full shadow-lg hover:bg-leher-accent transition-colors duration-300"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// Crops Data
const crops = [
  {
    name: "Sugar Cane",
    image:
      "https://framerusercontent.com/images/eSktKQfUavsIBYQ8gVcoO1ICgQ.png?scale-down-to=512",
  },
  {
    name: "Paddy",
    image:
      "https://framerusercontent.com/images/Bu31hmnrTcg6nIe2c6rL1DjvmU.png?scale-down-to=512",
  },
  {
    name: "Cotton",
    image:
      "https://framerusercontent.com/images/CSG5sRZ3YGpFD5b3mPOUIHZM.png?scale-down-to=512",
  },
  {
    name: "Wheat",
    image:
      "https://framerusercontent.com/images/GAYUUPnirVfWcI4qAsnFAdoN4.png?scale-down-to=512",
  },
  {
    name: "Vegetable",
    image:
      "https://framerusercontent.com/images/xejPxIg0lpj3tEp1mhqCLlVYc8.png?scale-down-to=512",
  },
];

// Steps Data
const steps = [
  {
    title: "Book via the Leher App",
    description:
      "Download the Leher App and schedule drone spray service for your crops with just three clicks.",
    image:
      "https://framerusercontent.com/images/4Xk3Rec5ULERiHzKh16cnBCHxoM.png?scale-down-to=512",
  },
  {
    title: "Pilot Sprays Your Crops",
    description:
      "Our trained drone pilot arrives at your farm on the scheduled day, ready to spray your crops with precision.",
    image:
      "https://framerusercontent.com/images/ncEhhPE1co12kDsftU3LQSM1pM.png?scale-down-to=512",
  },
  {
    title: "Pay after Spraying Done",
    description:
      "After the service is completed to your satisfaction, make a secure payment directly through the app.",
    image:
      "https://framerusercontent.com/images/FjMmV3Osj9XnjIjkVyRF2IpY7g.png?scale-down-to=512",
  },
];

const CheckIcon = () => (
  <svg
    className="h-6 w-6 text-white"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const BenefitCard: React.FC<{ title: string; description: string }> = ({
  title,
  description,
}) => (
  <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className="flex items-start">
      <div className="flex-shrink-0 bg-leher-green rounded-full p-2">
        <CheckIcon />
      </div>
      <div className="ml-4">
        <h3 className="text-lg font-semibold text-leher-dark">{title}</h3>
        <p className="mt-1 text-slate-600">{description}</p>
      </div>
    </div>
  </div>
);

const StepItem: React.FC<{
  number: string;
  title: string;
  description: string;
  isLast?: boolean;
}> = ({ number, title, description, isLast = false }) => (
  <div className="flex">
    <div className="flex flex-col items-center mr-4">
      <div>
        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-leher-green text-white font-bold text-lg">
          {number}
        </div>
      </div>
      {!isLast && <div className="w-px h-full bg-slate-300"></div>}
    </div>
    <div className={`pb-12 ${isLast ? "pb-0" : ""}`}>
      <h4 className="text-xl font-semibold text-leher-dark">{title}</h4>
      <p className="mt-1 text-slate-600">{description}</p>
    </div>
  </div>
);

export default FarmersPage;

