import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const LeherLogo = () => (
    <svg width="100" height="32" viewBox="0 0 134 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.858887 39.8665V0.620117H9.0055V27.498H22.7594V39.8665H0.858887Z" fill="#3A7D44"/>
        <path d="M30.6309 39.8665V0.620117H56.5165V8.58641H38.7775V15.702H54.0456V23.6683H38.7775V31.9002H57.0016V39.8665H30.6309Z" fill="#3A7D44"/>
        <path d="M64.647 39.8665V0.620117H72.7936V39.8665H64.647Z" fill="#3A7D44"/>
        <path d="M79.8086 39.8665V0.620117H105.694V8.58641H87.9552V15.702H103.223V23.6683H87.9552V31.9002H106.179V39.8665H79.8086Z" fill="#3A7D44"/>
        <path d="M113.119 39.8665V0.620117H133.579C133.579 11.536 126.791 16.2731 123.157 18.067L134 39.8665H124.78L115.823 21.0567H121.266V8.58641H113.119V39.8665Z" fill="#A8D8B0"/>
    </svg>
);

const HamburgerIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
    </svg>
);

const CloseIcon = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  }, [location]);

  const toggleMenu = () => {
    setIsOpen(prevState => {
      const isOpening = !prevState;
      document.body.style.overflow = isOpening ? 'hidden' : 'auto';
      return isOpening;
    });
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-base font-medium transition-colors hover:text-leher-green ${isActive ? 'text-leher-green' : 'text-slate-800'}`;

  return (
    <>
      <header className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-slate-200 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            <div className="flex-shrink-0">
              <Link to="/" aria-label="Home">
                  <LeherLogo />
              </Link>
            </div>
            <nav className="hidden lg:flex lg:space-x-10">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.path} to={link.path} className={navLinkClass}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="hidden lg:block">
              <Link to="/contact-us" className="inline-block bg-leher-green text-white font-semibold py-3 px-8 rounded-full shadow-sm hover:bg-leher-dark transition-all duration-300 transform hover:scale-105">
                Contact Us
              </Link>
            </div>
            <div className="lg:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-800 focus:outline-none" aria-expanded={isOpen} aria-label="Toggle menu">
                  <HamburgerIcon />
              </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 bg-leher-dark bg-opacity-95 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-6">
          <button onClick={toggleMenu} className="text-white focus:outline-none" aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <nav className="flex flex-col items-center justify-center h-full -mt-16 space-y-8">
          {NAV_LINKS.map((link) => (
            <NavLink 
              key={link.path} 
              to={link.path} 
              className={({ isActive }) => `text-3xl font-bold transition-colors hover:text-leher-accent ${isActive ? 'text-leher-accent' : 'text-white'}`}
            >
              {link.label}
            </NavLink>
          ))}
           <div className="pt-8">
              <Link to="/contact-us" className="inline-block bg-leher-accent text-leher-dark font-bold py-4 px-10 rounded-full shadow-lg hover:opacity-90 transition-opacity text-xl">
                Contact Us
              </Link>
            </div>
        </nav>
      </div>
    </>
  );
};

export default Header;