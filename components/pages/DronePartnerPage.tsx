import React from 'react';
import { Link } from 'react-router-dom';

const DronePartnerPage: React.FC = () => {
  return (
    <div className="bg-[#f5f5dc]"> {/* beige background for whole page */}

      {/* Hero Section */}
      <section className="relative bg-leher-dark text-white py-24 sm:py-32">
        <div className="absolute inset-0">
          <img
            src="https://media.istockphoto.com/id/898449496/photo/agriculture-drone-fly-to-sprayed-fertilizer-on-the-green-tea-fie.jpg?s=612x612&w=0&k=20&c=XB9L5U65qaNqs8k7KPKOiL6N_mj1d1JpKPJFcmMsrz0="
            alt="Drone Entrepreneurs"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-leher-dark to-leher-dark/50"></div>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold">
            Become a Drone Entrepreneur
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-300">
            Join Leher's network and build a successful drone service business in the booming agritech sector.
          </p>
          <Link
            to="/contact-us"
            className="mt-10 inline-block bg-leher-accent text-leher-dark font-bold py-4 px-10 rounded-full shadow-lg hover:opacity-90 transition-transform transform hover:scale-105 duration-300"
          >
            Partner With Us Today
          </Link>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-leher-green">
              The Leher Advantage for Entrepreneurs
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              We provide the tools, training, and support you need to launch and scale your business with confidence.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AdvantageCard
              iconPath="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              title="Drone & Equipment"
              description="Access to high-quality, government-approved agricultural drones and necessary equipment through our financing options."
            />
            <AdvantageCard
              iconPath="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
              title="Training & Certification"
              description="Get DGCA-certified drone pilot training and specialized operational training to become an expert in the field."
            />
            <AdvantageCard
              iconPath="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 015.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
              title="Market Access"
              description="We connect you with a steady stream of farmers in your region who need drone spraying services."
            />
          </div>
        </div>
      </section>

      {/* Partnership Model Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">

          {/* Image part – beige background corners removed */}
          <div className="lg:w-1/2 overflow-hidden rounded-xl">
            <img
              src="https://framerusercontent.com/images/K5Yw1OAtjYSqvqwalyrx2H6Y8Us.png?scale-down-to=1024"
              alt="Entrepreneurs working"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Text part – white box */}
          <div className="lg:w-1/2 bg-white rounded-xl shadow-md p-10">
            <h2 className="text-3xl font-bold text-leher-green">
              A Partnership Built for Growth
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Our model is designed for mutual success. You focus on delivering excellent service, and we handle the business development, technology, and support.
            </p>
            <ul className="mt-8 space-y-5">
              <ListItem text="Low Initial Investment with attractive financing support." />
              <ListItem text="Comprehensive business and technical support from experts." />
              <ListItem text="Operate under a recognized and trusted national brand." />
              <ListItem text="High earning potential in a rapidly growing market." />
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-leher-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to Take Flight as an Agri-preneur?
          </h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Take the first step towards a rewarding business opportunity. Contact us to learn more about our partnership program.
          </p>
          <div className="mt-8">
            <Link
              to="/contact-us"
              className="inline-block bg-leher-accent text-leher-dark font-bold py-4 px-10 rounded-full shadow-lg hover:opacity-90 transition-colors duration-300"
            >
              Get Help
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const AdvantageCard: React.FC<{ iconPath: string; title: string; description: string }> = ({
  iconPath,
  title,
  description,
}) => (
  <div className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-leher-accent mx-auto text-leher-green">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
      </svg>
    </div>
    <h3 className="mt-6 text-xl font-semibold text-leher-dark">{title}</h3>
    <p className="mt-2 text-slate-600">{description}</p>
  </div>
);

const ListItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-start">
    <svg
      className="flex-shrink-0 h-6 w-6 text-leher-green mt-1"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
    <span className="ml-3 text-lg text-slate-700">{text}</span>
  </li>
);

export default DronePartnerPage;
