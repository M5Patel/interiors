import React from "react";
import "../navcss/About.css";
import A1 from "../img/a1.avif";
import A2 from "../img/a2.avif";
import A3 from "../img/a3.avif";
import A4 from "../img/a4.avif";
import A5 from "../img/a5.avif";
import A6 from "../img/a6.avif";
import Footer from "../Footer";
const About = () => {
  const projectData = [
    { img: A1, title: "Project 01", sub: "Urban Oasis Apartment" },
    { img: A2, title: "Project 02", sub: "Modern Cozy Home" },
    { img: A3, title: "Project 03", sub: "Luxury Villa Design" },
    { img: A4, title: "Project 04", sub: "Minimal Studio" },
    { img: A5, title: "Project 05", sub: "Classic Family Home" },
    { img: A6, title: "Project 06", sub: "Natural Living Space" },
  ];
  
  return (
    <>
      <div className="travis">
        <div className="onleft">
          OUR SHOWCASE <br /> OF EXCELLENCE
        </div>
        <div className="onright">
         Discover a wide range of beautifully designed spaces that we are proud to create. Our projects showcase our versatility and dedication to bringing every client’s vision to life.
          Each project tells a unique story of creativity and exceptional craftsmanship.
        </div>
      </div>
      
      {/* {project section} */}
      <div className="projects-container">
        {projectData.map((item, index) => (
          <div className="project" key={index}>
            <div className="imbox">
              <img src={item.img} alt={item.sub} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.sub}</p>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
};

export default About;
