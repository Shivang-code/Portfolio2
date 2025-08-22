import styles from "./HeroStyles.module.css"
import sun from '../../assets/assets/sun.svg';
import moon from '../../assets/assets/moon.svg';
import twitterLight from '../../assets/assets/twitter-light.svg'
import twitterDark from '../../assets/assets/twitter-dark.svg';
import githubLight from '../../assets/assets/github-light.svg'
import githubDark from '../../assets/assets/github-dark.svg'
import LinkedinLight from '../../assets/assets/linkedin-light.svg'
import LinkedinDark from '../../assets/assets/linkedin-dark.svg'
import CV from '../../assets/assets/ShivangResume.pdf'
import { useTheme } from "../../common/ThemeContext";
import Myimg from '../../assets/assets/CartoonMe.png'



function Hero() {
  const {theme,toggleTheme}=useTheme();
  const themeIcon = theme === 'light' ? sun : moon;
  const twitterIcon = theme === 'light' ? twitterLight : twitterDark;
  const githubIcon = theme === 'light' ? githubLight : githubDark;
  const LinkedinIcon = theme === 'light' ? LinkedinLight : LinkedinDark;


  return (
    <section id="hero" className={styles.container}>
      <div className={styles.colorModeContainer}>
        <img className={styles.hero} src={Myimg} alt="MyProfile" 
        // style={{
        //   borderRadius: theme === "dark" ? "50%" :"0"
        // }}
        />
        
        <img className={styles.colorMode} src={themeIcon} alt="" onClick={toggleTheme} />
      </div>
        
      <div className={styles.info}>
        <h1>
            Shivang
            <br />
            Tyagi
        </h1>
        <h2>Web Developer</h2>
        <span>
            <a href="https://x.com/ShivangTya14329" target="_blank">
            <img src={twitterIcon} alt="" />
            </a>
            <a href="https://github.com/" target="_blank">
            <img src={githubIcon} alt="" />
            </a>
            <a 
  href="https://www.linkedin.com/in/shivang-tyagi-52391a249" 
target="_blank">
            <img src={LinkedinIcon} alt="" />
            </a>
        </span>
        <p className={styles.description}>with the passion for developing modern React web apps for commercial businesses.</p>
        <a href={CV} download>
          <button className="hover" >Resume</button>
        </a>
      </div>

    </section>
  )
}

export default Hero
