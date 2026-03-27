import React from 'react'
import Navbar from './components/Navbar/navbar'
import ServiceBadge from './components/ServiceBadge/ServiceBadge'
import PgCard from './components/PgCard/PgCard'
import TiffinPlanCard from './components/TiffinPlanCard/TiffinPlanCard'
import Footer from './components/Footer/Footer'


const App = () => {
  return (
    <div>
      <Navbar activePage="Home"/>
      <ServiceBadge label="Wifi" type="Hostel"/>
      <ServiceBadge label="Lunch" type="Tiffin"/>
      <div className='container'>
      <PgCard 
      pgName="StayHome PG"
      location="Manish Nagar"
      pricePerMonth={6000}
      roomType="Single"
      amenities={["Wifi","AC"]}
      rating={4}
      isAvailable={true}
      />

      <PgCard 
      pgName="LightHouse PG's"
      location="Nandanvan"
      pricePerMonth={5000}
      roomType="Double"
      amenities={["Wifi","AC","HouseKeeping"]}
      rating={3.5}
      isAvailable={true}
      />

      <PgCard 
      pgName="Priyadarshini PG's"
      location="Hingna"
      pricePerMonth={5500}
      roomType="single"
      amenities={["Wifi","AC","HouseKeeping"]}
      rating={4.5}
      isAvailable={true}
      />


</div>

<div className='container'>

      <TiffinPlanCard 
      providerName="Raisoni PG"
      mealType="veg"
      plans={[
      {type: "daily", price:100},
      {type: "monthly", price: 300}
    ]}
    rating={4}
    />

    <TiffinPlanCard 
      providerName="Satnam PG"
      mealType="non-veg"
      plans={[
      {type: "daily", price:200},
      {type: "monthly", price: 400}
    ]}
    rating={3.4}
    />


</div>

  <Footer />

</div>

    


  )
}

export default App
