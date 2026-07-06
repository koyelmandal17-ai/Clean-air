import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronRight } from 'lucide-react';

export default function MainNavigation({ onSearchClick, onReportClick, language, currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: language === 'EN' ? 'Home' : 'मुख्य', value: 'landing', href: '#home' },
    { name: language === 'EN' ? 'Live Map' : 'लाइव नक्शा', value: 'live-map', href: '#map-page' },
    { name: language === 'EN' ? 'Citizen' : 'नागरिक', value: 'landing', href: '#citizen' },
    { name: language === 'EN' ? 'Municipality' : 'नगर पालिका', value: 'landing', href: '#municipality' },
    { name: language === 'EN' ? 'AQI Prediction' : 'AQI भविष्यवाणी', value: 'prediction', href: '#prediction-page' },
    { name: language === 'EN' ? 'About' : 'हमारे बारे में', value: 'landing', href: '#about' },
  ];

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    if (link.value === 'landing') {
      setCurrentPage('landing');
      setTimeout(() => {
        try {
          const el = document.querySelector(link.href);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        } catch (err) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 80);
    } else {
      setCurrentPage(link.value);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`w-full bg-white transition-all duration-300 ${scrolled ? 'sticky top-0 z-40 border-b border-slate-200 shadow-md py-3' : 'border-b border-slate-200 py-4'} z-40`}>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Left: Brand Logo & Tagline */}
        <div className="flex flex-col select-none cursor-pointer" onClick={() => { setCurrentPage('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <div className="flex items-center space-x-1.5">
            <span className="text-[22px] font-bold text-[#15803D] flex items-center gap-1">
              <span>🌿</span> Clean air
            </span>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded uppercase tracking-wider">
              {language === 'EN' ? 'AI Portal' : 'एआई पोर्टल'}
            </span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium tracking-tight mt-[-2px]">
            {language === 'EN' ? 'Hyperlocal Pollution Intelligence' : 'हाइपरलोकल प्रदूषण खुफिया प्रणाली'}
          </span>
        </div>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className={`text-[15px] font-medium transition-colors ${
                (currentPage === link.value && (link.value !== 'landing' || link.href === '#home'))
                  ? 'text-[#15803D] underline underline-offset-4'
                  : 'text-slate-600 hover:text-[#15803D] hover:underline hover:underline-offset-4'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right: Search, Auth, and Primary CTA */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={onSearchClick}
            className="p-2 text-slate-400 hover:text-slate-600 transition rounded-full hover:bg-slate-100 cursor-pointer"
            title="Search pages or services"
          >
            <Search className="w-5 h-5" />
          </button>

          <button className="text-[15px] font-semibold text-slate-700 hover:text-slate-900 transition-colors px-3 py-1.5 rounded hover:bg-slate-50 cursor-pointer">
            {language === 'EN' ? 'Login' : 'लॉग इन'}
          </button>
          <button className="text-[15px] font-semibold text-slate-700 hover:text-slate-900 transition-colors px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-50 cursor-pointer">
            {language === 'EN' ? 'Register' : 'पंजीकरण'}
          </button>

          <button
            onClick={() => {
              setCurrentPage('live-map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-[15px] font-semibold text-white bg-[#15803D] hover:bg-[#166534] px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 flex items-center space-x-1.5 group cursor-pointer"
          >
            <span>{language === 'EN' ? 'Explore Platform' : 'प्लेटफ़ॉर्म खोजें'}</span>
            <ChevronRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile: Menu button & Search button */}
        <div className="flex items-center lg:hidden space-x-2">
          <button
            onClick={onSearchClick}
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-full cursor-pointer"
            title="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded cursor-pointer"
            title="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="lg:hidden w-full bg-white border-t border-slate-200 shadow-lg absolute left-0 right-0 z-40 py-4 px-6 flex flex-col space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`text-[16px] font-medium py-1 border-b border-slate-50 ${
                  (currentPage === link.value && (link.value !== 'landing' || link.href === '#home'))
                    ? 'text-[#15803D]'
                    : 'text-slate-700 hover:text-[#15803D]'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col space-y-2 pt-2 border-t border-slate-100">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className="w-full text-center text-[15px] font-semibold text-slate-700 border border-slate-300 py-2.5 rounded hover:bg-slate-50 transition cursor-pointer"
              >
                {language === 'EN' ? 'Login' : 'लॉग इन'}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="w-full text-center text-[15px] font-semibold text-slate-700 border border-slate-300 py-2.5 rounded hover:bg-slate-50 transition cursor-pointer"
              >
                {language === 'EN' ? 'Register' : 'पंजीकरण'}
              </button>
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                setCurrentPage('live-map');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-center text-[15px] font-semibold text-white bg-[#15803D] hover:bg-[#166534] py-3 rounded-lg shadow-sm transition cursor-pointer"
            >
              {language === 'EN' ? 'Explore Platform' : 'प्लेटफ़ॉर्म खोजें'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
