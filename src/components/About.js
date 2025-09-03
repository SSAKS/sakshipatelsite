import React from 'react'
import { aboutText } from '../data'

const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-2xl mx-auto">
        
 <div class="font font-Poppins min-h-[50px] max-w-2xl mx-auto relative py-12 px-4">
  {/* Big overlapping text */}
  <h1 class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl md:text-9xl font-semibold text-gray-400 opacity-20 select-none pointer-events-none whitespace-nowrap">
    ABOUT ME
  </h1>

  {/* Foreground content */}
  <div class="relative flex flex-col items-center" style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
    <h1 class="text-2xl md:text-4xl lg:text-6xl font-semibold text-gray-900 z-10">
      Know Me More
    </h1>
    <div class="w-14 md:w-20 h-1 md:h-2 bg-orange-600 mt-2 rounded"></div>
  </div>
</div>
        <p className="text-gray-700 dark:text-gray-300 leading-7 whitespace-pre-line">{aboutText}</p>
      </div>
    </section>
  )
}

export default About


