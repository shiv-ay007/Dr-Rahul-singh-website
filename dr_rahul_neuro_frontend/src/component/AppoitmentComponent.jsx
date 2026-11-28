import React from 'react'
import AppointmentBtn from './AppoitmentButton'

import bg from '../assets/pattern-2.png'

function AppointmentCard() {
  return (
    <div className='relative'>
    <div className='container z-20 relativ mx-auto px-6  lg:py-10  py-6 flex flex-col gap-4 lg:flex-row justify-between'>
        <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${bg})`,
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  opacity: 0.9,
                  zIndex: -1,
                }}
              ></div>
              <div className='inset-0 w-full h-full absolute bg-[#14457b] -z-20'></div>
        <h1 className='lg:text-5xl text-xl font-semibold mt-3 lg:leading-14 text-white z-50'>Book Your Consultation With <br/> Best Neurosurgeon Today</h1>
        <div className='flex lg:justify-center items-center '>
          <span className='bg-white p-1 rounded-sm '>

            <AppointmentBtn classes='' text='Book Appointment' link='/contact-us#form'/>
          </span>
        </div>
    </div>
    </div>
  )
}

export default AppointmentCard