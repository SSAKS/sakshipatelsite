import React from 'react'
import { siteMeta } from '../data'

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-xl mx-auto">
        {/* Heading theme */}
        <div className="font font-Poppins min-h-[50px] max-w-2xl mx-auto relative py-12 px-4">
          <h1 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl md:text-9xl font-semibold text-gray-400 opacity-20 select-none pointer-events-none whitespace-nowrap">
            CONTACT
          </h1>

          <div className="relative flex flex-col items-center" style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
            <h2 className="text-2xl md:text-4xl lg:text-6xl font-semibold text-gray-900 dark:text-gray-200 z-10">
             Get in Touch
            </h2>
            <div className="w-14 md:w-20 h-1 md:h-2 bg-orange-600 mt-2 rounded"></div>
          </div>
        </div>

        <form action="https://formspree.io/f/moqgwzjp" method="POST" className="bg-white dark:bg-gray-800 p-6 rounded shadow space-y-4">
          <input
            name="name"
            placeholder="Your name"
            required
            className="w-full px-4 py-2 rounded border border-gray-200 dark:border-gray-700 bg-transparent"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="w-full px-4 py-2 rounded border border-gray-200 dark:border-gray-700 bg-transparent"
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Message"
            required
            className="w-full px-4 py-2 rounded border border-gray-200 dark:border-gray-700 bg-transparent"
          />
          <div className="flex justify-between items-center">
            <div className="relative inline-flex group">
              <div
                className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-xl blur-lg filter group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200"
              ></div>
              <a
                href=""
                target="_blank"
                rel="noreferrer"
                role="button"
                className="relative inline-flex items-center justify-center px-5 py-2 text-base font-bold text-white transition-all duration-200 bg-gray-900 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-gray-600 rounded"
              >
                Learn more
              </a>
            </div>
            <a href={`mailto:${siteMeta.email}`} className="text-sm text-indigo-600">
              Or email me directly
            </a>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
