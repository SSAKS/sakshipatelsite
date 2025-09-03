import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import saks from '../components/saks.JPG'; // import your image

export default function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ['', 'FullStack Developer,', 'Frontend Developer,', 'Backend Developer,', 'Mobile Apps Developer.'],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-teal-100 via-purple-200 to-indigo-300 px-6 py-20 transition-colors duration-300">
      <div className="max-w-7xl w-full flex flex-col-reverse lg:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left animate-fade-in-up">
          <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Hi, I'm Sakshi Patel
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 mb-6 max-w-xl">
            A passionate{' '}
            <span className="text-indigo-700 font-medium">
              <span ref={typedRef} className="typing"></span>
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="relative inline-flex items-center justify-center px-6 py-3 text-white font-semibold rounded-xl bg-gray-900 border-2 border-transparent transition-all duration-300 hover:scale-105 hover:border-pink-500"
            >
              🚀 View Projects
            </a>

            <a
              href="#contact"
              className="relative inline-flex items-center justify-center px-6 py-3 text-white font-semibold rounded-xl bg-gray-900 border-2 border-transparent transition-all duration-300 hover:scale-105 hover:border-pink-500"
            >
              📬 Get In Touch
            </a>
          </div>
        </div>

        {/* Right Image (simple) */}
        <div className="flex-1 flex justify-center">
          <img
            src={saks} // imported image
            alt="Sakshi Patel"
            className="w-64 h-64 rounded-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
