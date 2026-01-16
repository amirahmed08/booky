import React from 'react'
import { useLoaderData, useParams } from 'react-router'
import { addToStoreDB } from '../../Utility/addToDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { ToastContainer, toast } from 'react-toastify';

const MySwal = withReactContent(Swal)


const BookDetails = () => {
    const { id }= useParams();
    const data= useLoaderData();
    const singleBook=data.find(book=>book.bookId===parseInt(id))
    const {bookId,bookName,author,image,review,totalPages,rating,category,tags,publisher,yearOfPublishing}=singleBook;

const handleMarkAsRead = (id) => {
    // store with Id
    // where to store?
    // array or collection if book already exist the show a alart
    //if book is not exist then push in the collection or array 

//     MySwal.fire({
//   title: "Good job!",
//   text: "You clicked the button!",
//   icon: "success"
// });

    addToStoreDB(id);
}

  return (
   <div className='flex flex-col md:flex-row md:w-2/3 mx-auto my-10 border border-gray-300 rounded-lg shadow-lg overflow-hidden'>
  {/* Image section - flex-1 on md (50%), full width on mobile */}
  <div className='md:flex-1 bg-gray-200 flex items-center justify-center p-6 md:p-10 w-full md:w-auto rounded-tr-2xl rounded-br-2xl mr-9 md:mr-0'>
    <img className='max-h-80 md:max-h-96 object-cover rounded-lg shadow-md' src={image} alt={bookName} />
  </div>
  
  {/* Content section */}
  <div className='flex-1 p-6 md:p-10 space-y-3 md:min-h-[28rem]'>
    {/* Title */}
    <h1 className='text-2xl md:text-3xl font-bold text-gray-900 leading-tight'>
      {bookName}
    </h1>
    
    {/* Author */}
    <p className='text-lg md:text-xl font-semibold text-gray-700'>By: {author}</p>
    
    {/* Divider */}
    <div className='border border-dashed border-gray-300'></div>
    
    {/* Category */}
    <p className='text-lg font-semibold text-gray-700'>{category}</p>
    
    {/* Divider */}
    <div className='border border-dashed border-gray-300'></div>
    
    {/* Review - with h-40 and scroll */}
    <div className='h-40 overflow-y-auto p-3 border border-gray-200 rounded-md bg-gray-50'>
      <p className='text-base font-normal text-gray-800 leading-relaxed'>{review}</p>
    </div>
    
    {/* Tags row */}
    <div className='flex items-center gap-3 py-2'>
      <span className='text-sm font-medium text-gray-500'>Tag</span>
      {tags.slice(0, 2).map((tag, index) => (
        <span key={index} className='text-sm font-semibold text-green-600 bg-gray-200 rounded-lg p-1'>#{tag}</span>
      ))}
    </div>
    
    {/* Divider */}
    <div className='border border-solid border-gray-300'></div>
    
    {/* Specs stack - GREEN TEXT matching screenshot */}
    <div className='space-y-1'>
      <p className='text-lg font-semibold'>Number of Pages: {totalPages}</p>
      <p className='text-lg font-semibold'>Publisher: {publisher}</p>
      <p className='text-lg font-semibold'>Year of Publishing: {yearOfPublishing}</p>
      <p className='text-lg font-semibold'>Rating: {rating}</p>
    </div>
    
    {/* Buttons */}
    <div className='flex flex-col sm:flex-row gap-3 mt-6 pt-4'>
      <button onClick={()=>handleMarkAsRead(id)} type="submit" className='px-6 py-2 btn btn-soft font-bold rounded-lg hover:bg-gray-400 transition-colors flex-1'>
        Mark as Read
      </button>
      <button className='px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex-1'>
        Add toWishlist
      </button>
    </div>
  </div>
</div>



  )
}

export default BookDetails