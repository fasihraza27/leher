import React from "react";

interface WelcomePageProps {
  onFinish: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onFinish }) => {
  return (
    <div className="flex items-center justify-center h-screen w-screen bg-leher-dark text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-leher-green to-leher-dark animate-pulse"></div>

      {/* Content */}
      <div className="relative z-10 text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-6xl font-extrabold text-leher-green drop-shadow-lg">
          🌱 Welcome to Leher
        </h1>
        <p className="mt-4 text-lg md:text-xl text-slate-200">
          Transforming Agriculture with Drone Technology 🚁
        </p>

        {/* Loading dots animation */}
        <div className="flex justify-center mt-6 space-x-2">
          <span className="w-3 h-3 bg-white rounded-full animate-bounce"></span>
          <span className="w-3 h-3 bg-white rounded-full animate-bounce delay-200"></span>
          <span className="w-3 h-3 bg-white rounded-full animate-bounce delay-400"></span>
        </div>

        {/* ✅ Enter Button */}
        <button
          onClick={onFinish}
          className="mt-8 px-8 py-3 bg-leher-green text-white font-bold rounded-full shadow-lg hover:bg-leher-accent transition transform hover:scale-105 duration-300"
        >
          Enter Website
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;
