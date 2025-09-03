import React from 'react';

const certifications = [
   { name: "Microsoft 365 Certified", issuer: "Microsoft", year: "2024" },
   { name: "Certified in Software Development", issuer: "Microsoft", year: "2024" },
  { name: "Introduction to Cyber Security", issuer: "Cisco Networking Academy", year: "2024" },
  { name: "Certified in PHP Developer", issuer: "TOPS Technologies", year: "2021" },
  { name: "Certified in Web Development", issuer: "TOPS Technologies", year: "2021" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-8 bg-gray-100 dark:bg-gray-800 animate-slideUp">
      <div className="max-w-6xl mx-auto">
        {/* Heading theme same as other sections */}
        <div className="font font-Poppins min-h-[50px] max-w-2xl mx-auto relative py-12 px-4">
          <h1 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl md:text-9xl font-semibold text-gray-400 opacity-20 select-none pointer-events-none whitespace-nowrap">
           MY  CERTIFICATIONS
          </h1>

          <div className="relative flex flex-col items-center" style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
            <h2 className="text-2xl md:text-4xl lg:text-6xl font-semibold text-gray-900 dark:text-gray-200 z-10">
              Certifications
            </h2>
            <div className="w-14 md:w-20 h-1 md:h-2 bg-orange-600 mt-2 rounded"></div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {certifications.map((c, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-lg font-semibold">{c.name}</h4>
              <p className="text-gray-600 dark:text-gray-400">{c.issuer} — {c.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
