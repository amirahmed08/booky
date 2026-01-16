import React, { use } from 'react'
import { IoStar } from "react-icons/io5";
import { Link } from 'react-router';


const Book = ({book}) => {
        // const data = use(bookPromise);
        // console.log(data)
        const {bookId,bookName,author,image,review,totalPages,rating,category,tags,publisher,yearOfPublishing}=book
  return (
    <Link to={`/bookDetails/${bookId}`}>
    <div className="card bg-base-100 w-96 shadow-sm p-3 m-3 border border-gray-200">
  <figure className='p-3 bg-base-300 rounded-md'>
    <img className='h-40'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-actions justify-first m-3">
  <button className="btn btn-soft btn-success rounded-2xl">{tags[0]}</button>
  <button className="btn btn-soft btn-success rounded-2xl">{tags[1]}</button>
</div>

  <div className="">
    <h2 className="card-title text-2xl font-bold items-center">{bookName}
        <div className="badge badge-secondary">Page:{totalPages}</div>
    </h2>
    <p className='mt-2'>{author}</p>
  </div>

  <div className="border-t-2 border-dashed border-gray-200 my-3"></div>

  <div className='flex justify-between'>
    <p className='font-semibold'>function</p>
    <span className='flex items-center gap-2'>{rating}<IoStar /></span>
  </div>
</div>
    </Link>
  )
}

export default Book