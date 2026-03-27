import React from 'react'
import styles from './ServiceBadge.module.css'

const ServiceBadge = ({label,type}) => {
  return (
    <div className={
        type==="Hostel"?styles.Hostel:styles.Tiffin
    }>{label}
    </div>
  )
}

export default ServiceBadge
