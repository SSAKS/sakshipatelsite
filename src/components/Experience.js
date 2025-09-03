import React from 'react';

const experience = [
  {
    role: "Web Development (Volunteer)",
    company: "Sofvare Solutions LLP",
    year: "2022",
    desc: `• Gained hands-on experience in website development using WordPress, customizing features and layouts with attention to detail and problem-solving.
• Developed documentation and user guides to reinforce understanding of system workflows and best practices.
• Learned cross-functional project workflows, digital platforms, and service delivery processes, building practical skills in a professional environment.`
  }
];


const Experience = () => {
  return (
    <section id="experience" className="py-20 px-8 bg-white dark:bg-gray-900 animate-fadeIn">
      <div className="max-w-6xl mx-auto">
        {/* Heading theme same as other sections */}
        <div className="font font-Poppins min-h-[50px] max-w-2xl mx-auto relative py-12 px-4">
          <h1 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl md:text-9xl font-semibold text-gray-400 opacity-20 select-none pointer-events-none whitespace-nowrap">
            MY EXPERIENCE
          </h1>

          <div className="relative flex flex-col items-center" style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
            <h2 className="text-2xl md:text-4xl lg:text-6xl font-semibold text-gray-900 dark:text-gray-200 z-10">
              Experience
            </h2>
            <div className="w-14 md:w-20 h-1 md:h-2 bg-orange-600 mt-2 rounded"></div>
          </div>
        </div>

        <div className="space-y-6 max-w-3xl mx-auto">
          {experience.map((exp, i) => (
            <div key={i} className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold">{exp.role}</h4>
              <p className="text-gray-600 dark:text-gray-400">{exp.company} — {exp.year}</p>
              <p className="mt-2 text-gray-700 dark:text-gray-300">{exp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
