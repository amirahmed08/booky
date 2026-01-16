import React from 'react'
import bannerImage from '../../assets/book1.png'
import './Banner.css'

const Banner = () => {
  return (
    <div className='flex justify-around items-center bg-base-300 rounded-2xl my-3 py-4 px-3 md:px-20'>
        <div>
            <h1 className='text-2xl font-bold md:text-6xl drop-shadow-md animate-slide-right'>
  Books to freshen up <br/> your bookshelf
</h1>

            <button className="btn text-white font-semibold mt-10 bg-green-500 rounded-md p-6 hover:bg-green-600 shadow-lg">View The List</button>
        </div>
        <div>
            <img 
  src={bannerImage} 
  className='w-40 h-50 md:w-[250px] md:h-[350px] drop-shadow-xl rounded-2xl transition-transform duration-300 hover:-translate-y-2' alt="" />
        </div>
    </div>
  )
}

export default Banner