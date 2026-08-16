
import React from 'react'
import styles from "./Contact.module.css";
export const Contact = () => {
  return (<>
    <footer id="contact" className={styles.container}>
        <div  className={styles.text}>
            <h2>Contact</h2>
            <p>Feel free to reach out!</p>
        </div>
        <ul className={styles.links}>
            <li className={styles.link}>
                <img className={styles.code} src="/assets/contact/emailIcon.png" alt="Email" />
                <a className={styles.mail} href="mailto:mariemcharef42@gmail.com">mariemcharef42@gmail.com</a>
            </li>
            <li className={styles.link}>
                <img className={styles.code} src="/assets/contact/githubIcon.png" alt="GitHub" />
                <a href="https://github.com/mariemcharef" target="_blank" rel="noopener noreferrer">github.com/mariemcharef</a>

            </li>
            <li className={styles.link}>
                <img className={styles.code} src="/assets/contact/linkedinIcon.png" alt="LinkedIn" />
                <a href="https://www.linkedin.com/in/mariem-charef-61360029b/" target="_blank" rel="noopener noreferrer">linkedin.com/in/mariem-charef-61360029b</a>
                
            </li>
            <li className={styles.link}>
                <img className={styles.code} src="/assets/contact/Codeforces.png" alt="Codeforces" />
                <a href="https://codeforces.com/profile/mariemcharef42" target="_blank" rel="noopener noreferrer">codeforces.com/profile/mariemcharef42</a>
                
            </li>
        </ul>
        
    </footer>
    <p className={styles.p}>© 2026 Mariem Charef. Built with React and Vite.</p>
    </>
  )
}

