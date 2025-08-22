import styles from './ProjectsStyles.module.css'
import Viberr from '../../assets/assets/viberr.png'
import freshburger from '../../assets/assets/fresh-burger.png'
import hipsster from '../../assets/assets/hipsster.png'
import fitlift from '../../assets/assets/fitlift.png'
import ProjectCard from '../../common/ProjectCard'

function Projects() {
  return (
    <section id="projects" className={styles.container}>
       <h1 className="sectionTitle">Projects</h1>
       <div className={styles.projectsContainer}>
        <ProjectCard src={Viberr} link="https://www.youtube.com/"
        h3="viber"
        p="Streaming App" />
        <ProjectCard src={freshburger} link="https://www.youtube.com/"
        h3="Fresh Burger"
        p="Hambuger Restaurant" />
        <ProjectCard src={hipsster} link="https://www.youtube.com/"
        h3="Hipsster Glasses"
        p="Glasses Shop" />
        <ProjectCard src={fitlift} link="https://www.youtube.com/"
        h3="Fit Lift"
        p="Fitness App" />
       </div>
    </section>
  )
}

export default Projects
