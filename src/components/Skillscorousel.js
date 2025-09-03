import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SkillsCarousel = () => {
  const skills = [
    { name: "JavaScript", icon: "🟨" },
    { name: "React.js", icon: "⚛️" },
    { name: "Node.js", icon: "🟩" },
    { name: "MongoDB", icon: "🍃" },
    { name: "HTML5", icon: "📄" },
    { name: "CSS3", icon: "🎨" },
    { name: "Python", icon: "🐍" },
    { name: "Git & GitHub", icon: "🔗" },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 1500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    cssEase: "linear",
    pauseOnHover: false,
  };

  return (
    <div className="skills-carousel" style={{ padding: "30px", background: "#f8f9fa" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>💡 Skills Showcase</h2>
      <Slider {...settings}>
        {skills.map((skill, index) => (
          <div key={index} style={{ textAlign: "center" }}>
            <div style={{ fontSize: "50px" }}>{skill.icon}</div>
            <p style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
              {skill.name}
            </p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default SkillsCarousel;
