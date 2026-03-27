import React from 'react'
import ServiceBadge from '../ServiceBadge/ServiceBadge'
import styles from './PgCard.module.css'

const PgCard = ({pgName, location, pricePerMonth, roomType, amenities, rating, isAvailable}) => {
  return (
    <div className= {styles.pgcontainer}>
      <h2>{pgName}</h2>
      <p>{location}</p>
      <p>{pricePerMonth}</p>
      <p>{roomType}</p>
      <div className={styles.amenities}>
        {
         amenities.map((item,index) =>(
          <ServiceBadge key={index} label={item} type="Hostel"  />

         ))
        }
      </div>
      <p>{rating}</p>
      <p className={isAvailable?styles.Available:styles.full}>{isAvailable?"Available":"Full"}</p>      
    </div>
  )
}

export default PgCard
