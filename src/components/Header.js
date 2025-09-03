import React, { useState, useEffect } from 'react';

const siteMeta = {
  name: 'Sakshi Patel',
  linkedin: 'https://www.linkedin.com/in/sakshi-patel-98628a283/',
  github: 'https://github.com/SSAKS',
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerShadow, setHeaderShadow] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Toggle header shadow on scroll
  useEffect(() => {
    function handleScroll() {
      setHeaderShadow(window.pageYOffset > 100);
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle dark mode class on root html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  return (
    <header
      className={`relative bg-white/80 dark:bg-gray-900/90 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700 sticky top-0 z-50 shadow-lg shadow-black/5 transition-shadow duration-300 ${
        headerShadow ? 'shadow-xl' : ''
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 pointer-events-none"></div>

      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and site info */}
          <div className="flex items-center space-x-3 group">
            
            <div>
              <h1 className="text-indigo-700 dark:text-indigo-300 font-semibold">{siteMeta.name}</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">{siteMeta.title}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
           <div className="hidden md:flex items-center space-x-8 text-gray-700 dark:text-gray-200">
            {[
              { name: 'Home', link: '#home' },
              { name: 'About', link: '#about' },
              { name: 'Skills', link: '#skills' },
              { name: 'Projects', link: '#projects' },
              { name: 'Certifications', link: '#certifications' },
               { name: 'Experience', link: '#experience' },
               { name: 'Education', link: '#education' },
              { name: 'Contact', link: '#contact' },
              
            ].map((item) => (
              <a
                key={item.name}
                href={item.link}
                className="relative group font-medium hover:text-blue-600 dark:hover:text-indigo-400 transition-colors duration-200"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 dark:bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Right side: Get Started, social links & dark mode toggle */}
          <div className="flex items-center space-x-4">
            

           <div class="relative inline-flex group">
  <div
    class="absolute transitiona-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-xl blur-lg filter group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200">
  </div>
  <a href="" target="_blank" title="" role="button"
    class="relative inline-flex items-center justify-center px-5 py-2 text-base font-bold text-white transition-all duration-200 bg-gray-900 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-gray-600 rounded">
    LinkedIn
  </a>
</div>
            <div class="relative inline-flex group">
  <div
    class="absolute transitiona-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-xl blur-lg filter group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200">
  </div>
  <a href="" target="_blank" title="" role="button"
    class="relative inline-flex items-center justify-center px-5 py-2 text-base font-bold text-white transition-all duration-200 bg-gray-900 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-gray-600 rounded">
    Github
  </a>
</div>

             

            {/* Mobile menu button */}
            <button
              id="mobile-menu-btn"
              className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-menu"
          className={`md:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700 shadow-lg animate-slide-down transition-transform duration-300 ${
            mobileMenuOpen ? 'block' : 'hidden'
          }`}
        >
          <div className="px-4 py-6 space-y-4">
            {['Home', 'About', 'Services', 'Contact'].map((item) => (
              <a
                key={item}
                href="#"
                className="block text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-indigo-400 font-medium py-2 transition-colors duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg mt-4"
              type="button"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
