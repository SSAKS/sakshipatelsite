import React from 'react'
import { education } from '../data'

const Education = () => {
  return (
    <section id="education" className="py-20 px-6 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Heading theme */}
        <div className="font font-Poppins min-h-[50px] max-w-2xl mx-auto relative py-12 px-4">
          <h1 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl md:text-9xl font-semibold text-gray-400 opacity-20 select-none pointer-events-none whitespace-nowrap">
           MY EDUCATION
          </h1>

          <div className="relative flex flex-col items-center" style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
            <h2 className="text-2xl md:text-4xl lg:text-6xl font-semibold text-gray-900 dark:text-gray-200 z-10">
              Education
            </h2>
            <div className="w-14 md:w-20 h-1 md:h-2 bg-orange-600 mt-2 rounded"></div>
          </div>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {education.map((ed, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold">{ed.degree}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{ed.school} • {ed.date}</p>
              <p className="mt-2 text-gray-700 dark:text-gray-300">{ed.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
