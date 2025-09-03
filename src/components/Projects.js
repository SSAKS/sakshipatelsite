import React, { useState } from "react";
import { projects } from "../data";

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="font font-Poppins min-h-[50px] max-w-2xl mx-auto relative py-12 px-4">
          <h1 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl md:text-9xl font-semibold text-gray-400 opacity-20 select-none pointer-events-none whitespace-nowrap">
            MY PROJECTS
          </h1>

          <div className="relative flex flex-col items-center mt-10 mb-10">
            <h2 className="text-2xl md:text-4xl lg:text-6xl font-semibold text-gray-900 dark:text-gray-200 z-10">
              Projects
            </h2>
            <div className="w-14 md:w-20 h-1 md:h-2 bg-orange-600 mt-2 rounded"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, idx) => (
            <ProjectCard key={idx} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="rounded-lg shadow overflow-hidden bg-gray-50 dark:bg-gray-800 p-6 flex flex-col justify-between">
      
      {/* Project Logo */}
      {project.logo && (
        <div className="flex justify-center mb-4">
          <img
            src={project.logo}
            alt={`${project.title} Logo`}
            className="w-20 h-20 object-contain rounded-full"
          />
        </div>
      )}

      <h4 className="text-xl font-semibold mb-2 text-center">{project.title}</h4>
      <p className="text-gray-700 dark:text-gray-300 mb-3">{project.desc}</p>
      <div className="flex flex-wrap gap-2 mb-3 justify-center">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs bg-indigo-100 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200 px-2 py-1 rounded"
          >
            {t}
          </span>
        ))}
      </div>

      

      {/* Centered Gradient Border Button */}
      <div className="flex justify-center mt-3">
        <div className="relative inline-flex group">
          <span className="absolute inset-0 rounded-xl border-2 border-transparent bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></span>
          <a
            href={project.link ? project.link : "#"}
            target="_blank"
            rel="noreferrer"
            className="relative inline-flex items-center justify-center px-5 py-2 text-base font-bold text-white bg-gray-900 border-2 border-transparent rounded transition-all duration-200 hover:bg-gray-800"
          >
            View Project →
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;
