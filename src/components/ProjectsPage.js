import React from "react";
import { projects } from "../data";

const ProjectsPage = () => {
  return (
    <div className="max-w-6xl mx-auto py-20 px-6">
      <h1 className="text-4xl md:text-6xl font-bold text-center mb-10">My Projects</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, idx) => (
          <div key={idx} className="rounded-lg shadow overflow-hidden bg-gray-50 dark:bg-gray-800 p-6">
            <img src={p.img} alt={p.title} className="w-full h-48 object-cover mb-4" />
            <h2 className="text-2xl font-semibold mb-2">{p.title}</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-3">{p.desc}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {p.tech.map((t) => (
                <span key={t} className="text-xs bg-indigo-100 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200 px-2 py-1 rounded">
                  {t}
                </span>
              ))}
            </div>
            {p.link ? (
              <a href={p.link} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                View Project →
              </a>
            ) : (
              <span className="text-sm text-gray-500">Link coming soon</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
