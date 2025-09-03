import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SkillsCarousel = () => {
  const categories = [
    { title: "Database Management", items: ["MySQL", "MongoDB", "Database Design"] },
    { title: "Version Control", items: ["Git", "GitHub", "GitLab", "Linux", "VS Code"] },
    { title: "DevOps", items: ["Docker"] },
    { title: "Testing & Debugging", items: ["Unit Testing", "Automated Testing", "Debugging"] },
    { title: "Programming Languages", items: ["PHP", "Python", "JavaScript", "SQL", "Java"] },
    { title: "Frontend Development", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
    { title: "Backend Development", items: ["Node.js", "MongoDB"] },
    { title: "Web Design", items: ["Figma", "WordPress"] },
    { title: "Mobile Apps", items: ["Java", "Flutter"] },
  ];

  const logos = {
    "MySQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "Database Design": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    "Git": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    "GitHub": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    "GitLab": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-plain.svg",
    "Linux": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    
    "Docker": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    "Unit Testing": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
    "Debugging": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "PHP": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "SQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    "HTML5": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "CSS3": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    "React.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "Figma": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    "WordPress": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
    "Flutter": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2200,
    cssEase: "linear",
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section id="skills" className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading theme same as About section */}
        <div className="font font-Poppins min-h-[50px] max-w-2xl mx-auto relative py-12 px-4">
          <h1 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl md:text-9xl font-semibold text-gray-400 opacity-20 select-none pointer-events-none whitespace-nowrap">
            SKILLS & EXPERTISE
          </h1>

          <div className="relative flex flex-col items-center" style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
            <h2 className="text-2xl md:text-4xl lg:text-6xl font-semibold text-gray-900 dark:text-gray-200 z-10">
              Skills
            </h2>
            <div className="w-14 md:w-20 h-1 md:h-2 bg-orange-600 mt-2 rounded"></div>
          </div>
        </div>

        <Slider {...settings}>
          {categories.map((cat) => (
            <div key={cat.title} className="px-3">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 h-full min-h-[260px] flex flex-col">
                <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
                  {cat.title}
                </h3>
                <ul className="space-y-3">
                  {cat.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium"
                    >
                      <img
                        src={logos[skill] || "/logos/placeholder.svg"}
                        alt={`${skill} logo`}
                        className="w-6 h-6 object-contain"
                        loading="lazy"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default SkillsCarousel;
