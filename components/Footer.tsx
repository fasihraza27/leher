import React from 'react';
import { Link } from 'react-router-dom';

const LeherLogo = () => (
  <svg
    width="120"
    height="38"
    viewBox="0 0 134 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.858887 39.8665V0.620117H9.0055V27.498H22.7594V39.8665H0.858887Z"
      fill="white"
    />
    <path
      d="M30.6309 39.8665V0.620117H56.5165V8.58641H38.7775V15.702H54.0456V23.6683H38.7775V31.9002H57.0016V39.8665H30.6309Z"
      fill="white"
    />
    <path
      d="M64.647 39.8665V0.620117H72.7936V39.8665H64.647Z"
      fill="white"
    />
    <path
      d="M79.8086 39.8665V0.620117H105.694V8.58641H87.9552V15.702H103.223V23.6683H87.9552V31.9002H106.179V39.8665H79.8086Z"
      fill="white"
    />
    <path
      d="M113.119 39.8665V0.620117H133.579C133.579 11.536 126.791 16.2731 123.157 18.067L134 39.8665H124.78L115.823 21.0567H121.266V8.58641H113.119V39.8665Z"
      fill="#A8D8B0"
    />
  </svg>
);

const Footer: React.FC = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/', // ✅ Facebook Official
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 
            4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 
            1.492-3.89 3.777-3.89 1.094 0 2.238.195 
            2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 
            1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 
            21.128 22 16.991 22 12z"
          />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/', // ✅ Instagram Official
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.75 2h8.5C19.55 2 22 4.45 22 
            7.75v8.5c0 3.3-2.45 5.75-5.75 
            5.75h-8.5C4.45 22 2 19.55 2 
            16.25v-8.5C2 4.45 4.45 2 7.75 2zm0 
            1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 
            4.25 0 007.75 20.5h8.5a4.25 4.25 0 
            004.25-4.25v-8.5a4.25 4.25 0 
            00-4.25-4.25h-8.5zm4.25 3.25a5.75 
            5.75 0 110 11.5 5.75 5.75 0 010-11.5zm0 
            1.5a4.25 4.25 0 100 8.5 4.25 4.25 0 
            000-8.5zm5.75-2.25a1.25 1.25 0 
            110 2.5 1.25 1.25 0 010-2.5z"
          />
        </svg>
      ),
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/', // ✅ Twitter Official
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="currentColor">
          <path d="M8.29 20.25c7.55 0 11.68-6.26 
          11.68-11.68 0-.18 0-.36-.01-.53A8.35 
          8.35 0 0022 5.92a8.19 8.19 0 
          01-2.36.65 4.11 4.11 0 001.8-2.27 
          8.22 8.22 0 01-2.6.99 4.11 4.11 0 
          00-7 3.74 11.65 11.65 0 
          01-8.46-4.29 4.1 4.1 0 001.27 
          5.48A4.07 4.07 0 012.8 
          9.71v.05a4.1 4.1 0 003.29 
          4.02 4.1 4.1 0 01-1.85.07 4.11 
          4.11 0 003.83 2.85A8.23 8.23 0 
          012 18.41a11.62 11.62 0 
          006.29 1.84" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/', // ✅ LinkedIn Official
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 0H5C2.24 0 0 2.24 0 5v14c0 
            2.76 2.24 5 5 5h14c2.76 0 5-2.24 
            5-5V5c0-2.76-2.24-5-5-5zM8 19H5V8h3v11zm-1.5-12.27c-.97 
            0-1.75-.79-1.75-1.76s.78-1.76 
            1.75-1.76S8.25 4 8.25 4.97 7.47 
            6.73 6.5 6.73zM20 19h-3v-5.6c0-3.37-4-3.11-4 
            0V19h-3V8h3v1.77c1.4-2.59 7-2.78 
            7 2.48V19z"
          />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-leher-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <LeherLogo />
            <p className="mt-6 text-slate-300 max-w-md">
              Revolutionizing agriculture with cutting-edge drone technology,
              empowering farmers for a sustainable and prosperous future.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold tracking-wider uppercase text-leher-light-green">
                Services
              </h4>
              <ul className="mt-4 space-y-3 text-slate-300">
                <li>
                  <Link
                    to="/agriculture-drone-spraying"
                    className="hover:text-leher-accent transition-colors"
                  >
                    Drone Spraying
                  </Link>
                </li>
                <li>
                  <Link
                    to="/drone-pilot-training"
                    className="hover:text-leher-accent transition-colors"
                  >
                    Pilot Training
                  </Link>
                </li>
                <li>
                  <Link
                    to="/drone-partner"
                    className="hover:text-leher-accent transition-colors"
                  >
                    Partnership
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold tracking-wider uppercase text-leher-light-green">
                Company
              </h4>
              <ul className="mt-4 space-y-3 text-slate-300">
                <li>
                  <Link
                    to="/about-us"
                    className="hover:text-leher-accent transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    className="hover:text-leher-accent transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact-us"
                    className="hover:text-leher-accent transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold tracking-wider uppercase text-leher-light-green">
                Legal
              </h4>
              <ul className="mt-4 space-y-3 text-slate-300">
                <li>
                  <a href="#" className="hover:text-leher-accent transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-leher-accent transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-700 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Leher Agritech. All rights
            reserved.
          </p>
          <div className="flex space-x-4 mt-6 sm:mt-0">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 bg-slate-700/50 p-2 rounded-full hover:text-leher-accent hover:bg-leher-green transition-all duration-300"
              >
                <span className="sr-only">{item.name}</span>
                <item.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
