import { useState } from "react";
import ProjectCard from "./ProjectCard";
import Modal from "./Modal";
import Viberr from "../assets/assets/viberr.png";
import freshburger from "../assets/assets/fresh-burger.png";
import hipsster from "../assets/assets/hipsster.png";
import fitlift from "../assets/assets/fitlift.png";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div>
      <ProjectCard
        src={Viberr}
        h3="Viber"
        p="Streaming App"
        onClick={() => setSelectedProject({ src: Viberr, h3: "Viber", p: "Streaming App" })}
      />
      <ProjectCard
        src={freshburger}
        h3="Fresh Burger"
        p="Hamburger Restaurant"
        onClick={() => setSelectedProject({ src: freshburger, h3: "Fresh Burger", p: "Hamburger Restaurant" })}
      />
      <ProjectCard
        src={hipsster}
        h3="Hipster Glasses"
        p="Glasses Shop"
        onClick={() => setSelectedProject({ src: hipsster, h3: "Hipster Glasses", p: "Glasses Shop" })}
      />
      <ProjectCard
        src={fitlift}
        h3="Fit Lift"
        p="Fitness App"
        onClick={() => setSelectedProject({ src: fitlift, h3: "Fit Lift", p: "Fitness App" })}
      />

      {/* Render Modal Only When a Project is Selected */}
      {selectedProject && <Modal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  );
}

export default Projects;
