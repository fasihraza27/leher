import React from 'react';
import { Link } from 'react-router-dom';

const PilotTrainingPage: React.FC = () => {
  return (
    <div>
      {/* Hero Section (dark rahega) */}
      <section className="relative bg-leher-dark py-24 sm:py-32 text-white">
        <div className="absolute inset-0">
          <img
            src="https://framerusercontent.com/images/j6ZYO8btB90KDh3JjOtE0hmnQ.png?scale-down-to=2048"
            alt="Drone Pilot Training"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-leher-dark to-leher-dark/50"></div>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold">
            Become a Certified Drone Pilot
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-300">
            Launch your career in the drone industry with our DGCA-approved Remote Pilot Training program.
          </p>
          <Link
            to="/contact-us"
            className="mt-10 inline-block bg-leher-accent text-leher-dark font-bold py-4 px-10 rounded-full shadow-lg hover:opacity-90 transition-transform transform hover:scale-105 duration-300"
          >
            Apply For Next Batch
          </Link>
        </div>
      </section>

      {/* Course Details Section → beige */}
      <section className="py-20 md:py-28 bg-[#f5f5dc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative">
              <img
                src="https://framerusercontent.com/images/pI5kNP0xFAtGfQhwGY7DRjGo6M.jpg?scale-down-to=1024"
                alt="Training class"
                className="rounded-xl shadow-2xl"
              />
            </div>
            <div className="mt-12 lg:mt-0">
              <h2 className="text-3xl md:text-4xl font-bold text-leher-dark">
                A Curriculum Designed for Excellence
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                We provide theoretical knowledge and practical skills to make you a confident and competent drone pilot.
              </p>
              <ul className="mt-8 space-y-4">
                <TrainingListItem text="DGCA regulations and air law" />
                <TrainingListItem text="Basic principles of flight and aerodynamics" />
                <TrainingListItem text="Drone equipment maintenance and emergency procedures" />
                <TrainingListItem text="Hands-on flight training and simulation" />
                <TrainingListItem text="Agricultural SOPs for spraying and data collection" />
                <TrainingListItem text="Weather and meteorology basics" />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Train With Us Section → beige */}
     <section className="py-20 md:py-28 bg-[#f5f5dc]">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl md:text-4xl font-bold text-center text-leher-dark max-w-3xl mx-auto">
      The Leher Advantage for Aspiring Pilots
    </h2>
    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <FeatureCard
        icon="M9 12l2 2 4-4M7.835 4.697A7.975 7.975 0 004 12a7.975 7.975 0 003.835 7.303A7.975 7.975 0 0012 20a7.975 7.975 0 007.303-3.835A7.975 7.975 0 0020 12a7.975 7.975 0 00-3.835-7.303A7.975 7.975 0 0012 4a7.975 7.975 0 00-4.165.697z"
        title="DGCA Approved"
        description="Our curriculum and training organization are fully compliant with DGCA standards."
      />
      <FeatureCard
        icon="M16 7a4 4 0 11-8 0 4 4 0 018 0zm0 0v1a4 4 0 01-8 0V7"
        title="Experienced Instructors"
        description="Learn from industry veterans with thousands of hours of flight experience."
      />
      <FeatureCard
        icon="M21 13.255A23.931 23.931 0 0112 21a23.931 23.931 0 01-9-7.745"
        title="Placement Assistance"
        description="Get access to job opportunities within our network of drone entrepreneurs."
      />
      <FeatureCard
        icon="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5z"
        title="State-of-the-Art Facility"
        description="Train with the latest drones and simulators in a professional environment."
      />
    </div>
  </div>
</section>


      {/* CTA Section (dark rahega) */}
      <section className="bg-leher-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to Launch Your Drone Career?</h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Seats are limited. Enroll today to secure your spot in the next batch and take the first step towards an exciting future.
          </p>
          <div className="mt-8">
            <Link
              to="/contact-us"
              className="inline-block bg-leher-green text-white font-bold py-4 px-10 rounded-full shadow-lg hover:bg-opacity-90 transition-opacity duration-300"
            >
              Enroll In Course
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const TrainingListItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-center">
    <svg className="flex-shrink-0 h-5 w-5 text-leher-green" viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293..."
        clipRule="evenodd"
      />
    </svg>
    <span className="ml-3 text-lg text-slate-700">{text}</span>
  </li>
);

const FeatureCard: React.FC<{ icon: string; title: string; description: string }> = ({
  icon,
  title,
  description,
}) => (
  <div className="bg-white p-8 rounded-xl shadow-md text-center transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-leher-accent mx-auto text-leher-green">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
      </svg>
    </div>
    <h3 className="mt-6 text-xl font-bold text-leher-dark">{title}</h3>
    <p className="mt-2 text-slate-600">{description}</p>
  </div>
);

export default PilotTrainingPage;

