import React from "react";
import styles from './Nav.module.css'
const Nav = () => {
    return (
        <nav className={`${styles.nav}`}>
            <div className={styles.logo}>
            <img src="/src/img/1.png" alt="logo"/>
      </div>

      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
        </nav>
    )
}
 export default Nav