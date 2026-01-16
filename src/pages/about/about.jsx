import React from 'react'
import './about.css'

const About = () => {
  return (
    <div className='flex flex-col min-h-[calc(100vh-300px)] md:min-h-[calc(100vh-120px)] justify-center items-center px-4 py-12'>
      <div className='text-center max-w-4xl'>
        <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight animate-slide-down'>
              At first, go to home page and then select your favorite book.
        </h2>
      </div>
    </div>
  )
}

export default About
