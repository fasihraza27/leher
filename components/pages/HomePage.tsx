import React, { useState } from "react";
import { Link } from "react-router-dom";

const ArrowRightIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 ml-2 transition-transform group-hover:translate-x-1"
    viewBox="0 0 20 20"
    fill="currentColor"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);

// Animated Stats Section
const AnimatedStats: React.FC = () => {
  const stats = [
    {
      image:
        "https://framerusercontent.com/images/FnoMwJFxxiu83Wxw0BwbmF0G8A.gif",
      number: "30,000+",
      label: "Acres Sprayed",
    },
    {
      image:
        "https://framerusercontent.com/images/YILze8PkHJVlFNdMwKng9MXlhTM.gif",
      number: "100+",
      label: "Drone Entrepreneurs",
    },
    {
      image:
        "https://framerusercontent.com/images/0sODQKay2Ln40ufJ7It6CHeWTQ.gif",
      number: "2100+",
      label: "Satisfied Farmers",
    },
  ];

  return (
    <section className="bg-green-500 py-11">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-around items-center gap-8 text-white">
        {stats.map(({ image, number, label }, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <img
              src={image}
              alt={label}
              className="w-12 h-12 object-contain animate-bounce"
            />
            <div>
              <h3 className="text-2xl font-bold">{number}</h3>
              <p className="text-lg">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: "What is the Range of Agriculture Drone Services?",
      answer:
        "Our drones can cover large areas efficiently with minimal time and resources.",
    },
    {
      question:
        "Whom should I contact to access agricultural drone for crop spraying?",
      answer:
        "You can contact Leher Agritech’s customer support team or nearest service partner.",
    },
    {
      question: "How do agricultural drones help me save money?",
      answer:
        "By reducing labor costs, optimizing chemical use, and ensuring efficient spraying.",
    },
    {
      question: "Are agricultural drones hard to use?",
      answer:
        "No, with our training programs, farmers and entrepreneurs can operate drones easily.",
    },
    {
      question: "Which crops can I use agricultural drones on?",
      answer:
        "Drones can be used on various crops including rice, wheat, maize, and more.",
    },
    {
      question: "How much does a farming drone cost?",
      answer:
        "The cost depends on model and features, starting from affordable solutions for farmers.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#f5f5dc] py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-leher-green text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border rounded-lg bg-white shadow-sm">
              <button
                className="w-full flex justify-between items-center px-6 py-4 text-left text-lg font-semibold text-leher-dark"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                {faq.question}
                <span className="text-leher-green font-bold text-2xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-slate-600 text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Home Page
const HomePage: React.FC = () => {
  return (
    <div className="overflow-x-hidden bg-[#f5f5dc]">
      {/* Hero Section */}
      <section className="relative bg-leher-dark text-white min-h-[75vh] flex items-center">
        <div className="absolute inset-0">
          <video
            src="https://framerusercontent.com/assets/LubGAgYXNYtBrjtq5PK8Jro5aks.mp4"
            loop
            preload="auto"
            autoPlay
            muted
            className="w-full h-full object-cover"
          ></video>
          <div className="absolute inset-0 bg-leher-dark/10"></div>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight">
            <span className="block text-leher-green">
              Transforming Agriculture
            </span>
            <span className="block mt-2">with Drone Technology</span>
          </h1>
          <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-slate-300">
            Empowering farmers with precision spraying, data-driven insights,
            and a network of skilled drone entrepreneurs and pilots.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link
              to="/agriculture-drone-spraying"
              className="group inline-flex items-center justify-center bg-leher-green text-white font-bold py-4 px-10 rounded-full shadow-lg hover:bg-opacity-90 transition-transform transform hover:scale-105 duration-300"
            >
              For Farmers
              <ArrowRightIcon />
            </Link>
            <Link
              to="/drone-partner"
              className="inline-flex items-center justify-center bg-white text-leher-dark font-bold py-4 px-10 rounded-full shadow-lg hover:bg-slate-200 transition-transform transform hover:scale-105 duration-300"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>

      <AnimatedStats />

      {/* Services Section */}
      <section className="py-20 md:py-28 bg-[#f5f5dc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-leher-green">
              Our Complete Ecosystem
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              We connect farmers, drone entrepreneurs, and aspiring pilots to
              create a sustainable and efficient agricultural future.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10s5 2 7 0l-2.657-2.657m0 0a8 8 0 015.657 5.657"
                  />
                </svg>
              }
              title="Farmers"
              description="Increase yield and reduce costs with our precision drone spraying services. Get uniform coverage and save up to 90% water."
              link="/agriculture-drone-spraying"
            />
            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              }
              title="Drone Entrepreneurs"
              description="Start or scale your drone business with our support. We provide drones, training, and a network of farmers."
              link="/drone-partner"
            />
            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 a0 01.665 -6.479L12 14z" />
                  <path
                    fillRule="evenodd"
                    d="M12 14l9-5-9-5-9 5 9 5zm0 0 l6.16-3.422 a12.083 12.083 0 01.665 6.479 A11.952 11.952 0 0012 20.055 a11.952 11.952 0 00-6.824 -5.998 a12.078 12.078 a0 01.665 -6.479L12 14z"
                    clipRule="evenodd"
                  />
                </svg>
              }
              title="Drone Pilot Training"
              description="Become a certified drone pilot with our DGCA-approved training programs. Launch your career in a high-growth industry."
              link="/drone-pilot-training"
            />
          </div>
        </div>
      </section>

      {/* Why Leher Section */}
      <section className="py-20 md:py-28 bg-[#f5f5dc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="relative">
              <img
                className="rounded-xl shadow-2xl"
                src="https://framerusercontent.com/images/jYG72FWHIafnZsDr2r5LsSenNQ.gif"
                style={{ width: "480px", height: "450px" }}
                alt="Drone in action"
              />
            </div>
            <div className="mt-12 lg:mt-0">
              <h2 className="text-3xl md:text-4xl font-bold text-leher-green">
                Why Choose Leher?
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Leher is at the forefront of the agricultural drone revolution
                in India. We're building a complete ecosystem to ensure success
                for every stakeholder.
              </p>
              <dl className="mt-10 space-y-10">
                <FeatureItem
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                  }
                  title="Advanced Technology"
                  description="Utilizing state-of-the-art drones for unparalleled precision and efficiency."
                />
                <FeatureItem
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  }
                  title="Comprehensive Support"
                  description="From financing to training and market access, we provide end-to-end support."
                />
                <FeatureItem
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  }
                  title="Nationwide Network"
                  description="Connecting thousands of farmers with our growing network of drone service providers."
                />
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />
    </div>
  );
};

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  link,
}) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
    <div className="p-8">
      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-leher-accent text-leher-green group-hover:bg-leher-green group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <h3 className="mt-6 text-xl font-bold text-leher-dark">{title}</h3>
      <p className="mt-2 text-slate-600 leading-relaxed">{description}</p>
      <Link
        to={link}
        className="mt-6 inline-flex items-center text-leher-green font-bold group"
      >
        Learn More <ArrowRightIcon className="h-5 w-5" />
      </Link>
    </div>
  </div>
);

interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({
  icon,
  title,
  description,
}) => (
  <div className="flex">
    <div className="flex-shrink-0">
      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-leher-green text-white">
        {icon}
      </div>
    </div>
    <div className="ml-4">
      <dt className="text-lg font-bold text-leher-dark">{title}</dt>
      <dd className="mt-2 text-base text-slate-600">{description}</dd>
    </div>
  </div>
);

export default HomePage;
