import React from 'react'
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <div className={styles.footer}>
    <h2 className={styles.footerLogo}>Tifstay</h2>
    <div className={styles.footerlink}>
        <span>Home</span>
        <span>PG's</span>
        <span>Tiffin</span>
    </div>
      
    <p className={styles.copy}>&copy; 2026 Tifstay.All rights reserved</p>
    </div>
  )
}

export default Footer
