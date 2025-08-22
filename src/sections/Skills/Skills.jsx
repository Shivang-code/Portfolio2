
import styles from './SkillStyles.module.css'
import checkMarkIconDark from '../../assets/assets/checkmark-dark.svg';
import checkMarkIconLight from '../../assets/assets/checkmark-light.svg'
import SkillsList from '../../common/SkillsList'
import { useTheme } from '../../common/ThemeContext';


function Skills() {
  const { theme } = useTheme();
  const checkMarkIcon = theme === 'light' ? checkMarkIconLight : checkMarkIconDark;
  return (
    <section id='skills' className={styles.container}
    >
        <h1 className='sectionTitle'>Skills</h1>
        <div className={styles.skillList}>
        <SkillsList src={checkMarkIcon}
        skill="HTML"/>
        <SkillsList src={checkMarkIcon}
        skill="CSS"/> 
       <SkillsList src={checkMarkIcon}
        skill="JavaScript"/>
        <SkillsList src={checkMarkIcon}
        skill="TypeScript"/>
        <SkillsList src={checkMarkIcon}
        skill="Node"/>
        </div>
        <hr />
        <div className={styles.skillList}>
        <SkillsList src={checkMarkIcon}
        skill="React"/>
        <SkillsList src={checkMarkIcon}
        skill="Angular"/> 
       <SkillsList src={checkMarkIcon}
        skill="Vue"/>
        <SkillsList src={checkMarkIcon}
        skill="Tailwind CSS"/>
        </div>
        <hr />
        <div className={styles.skillList}>
        <SkillsList src={checkMarkIcon}
        skill="Redux"/>
        <SkillsList src={checkMarkIcon}
        skill="Webpack"/> 
       <SkillsList src={checkMarkIcon}
        skill="Git"/>
        <SkillsList src={checkMarkIcon}
        skill="Jest"/>
        <SkillsList src={checkMarkIcon}
        skill="Bootstrap"/>
        </div>

      
    </section>
  )
}

export default Skills
