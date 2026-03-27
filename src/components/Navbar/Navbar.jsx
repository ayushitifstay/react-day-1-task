import React from 'react'
import styles from './Navbar.module.css'

const Navbar = ({activePage}) => {
  return (
    <div className={styles.Navbarcontainer}>
        <div>
            <h1>Tifstay</h1>
        </div>
        <div className={styles.linkcontainer}>
            <ul>
                <li><a href='#'><span
                className={
                    activePage==="Home"?styles.active:styles.link 
                }
                >
                Home </span></a></li>

                <li><a href='#'><span 
                className={
                    activePage==="PG's"?styles.active:styles.link
                }
                >
                PG's </span></a></li>

                <li><a href='#'><span
                className={
                    activePage==="Tiffin"?styles.active:styles.link
                }
                >
                Tiffin </span></a></li>
            </ul>
        </div>
        <div className={styles.servicecontainer}>
            <button>List Your Services</button>
        </div>
    </div>
  )
}
export default Navbar
