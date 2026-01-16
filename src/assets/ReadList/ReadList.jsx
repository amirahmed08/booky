import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook, removeFromReadList } from '../../Utility/addToDB';
import Book from '../../pages/Book/Book';


const ReadList = () => {
const [readList, setReadList] = useState([])
const [sort, setSort] = useState('')
  const data = useLoaderData();
  console.log(data);

  useEffect(() => {
    // You can perform any side effects or data fetching here if needed
    const storedBookData = getStoredBook();
    // console.log(storedBookData);
   const ConvertedStoredBook = storedBookData.map(id => parseInt(id));
   const myReadList= data.filter(book => ConvertedStoredBook.includes(book.bookId));
  setReadList(myReadList)
  }, []);

  const handleSort = (type) => {
    setSort(type);
    if(type === 'Pages'){
      const sortedByPages = [...readList].sort((a,b) => a.totalPages - b.totalPages);
      setReadList(sortedByPages);
    }
    if(type === 'Ratings'){
      const sortedByRatings = [...readList].sort((a,b) => b.rating - a.rating);
      setReadList(sortedByRatings);
    }
  }
  return (
    <div>
        <div className='bg-gray-100 py-3 mb-6 rounded-lg shadow-md'>
            <h2 className='text-3xl font-bold text-center my-6'>Book</h2>
        </div>
        <div className='text-center'>
          <div className="dropdown">
  <div tabIndex={0} role="button"  className="btn m-1">Sort by: {sort? sort:""}</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={() => handleSort('Pages')}>Pages</a></li>
    <li><a onClick={() => handleSort('Ratings')}>Rating</a></li>
  </ul>
</div>
        </div>
         <div>
             <Tabs>
    <TabList>
      <Tab>Read Book List </Tab>
      <Tab>My Wish List</Tab>
    </TabList>

    <TabPanel>
      <h2>Book i read {readList.length}</h2>
      {
        readList.map(b => <Book key={b.bookId} book={b}></Book>)
      }
    </TabPanel>
    <TabPanel>
      <h2>My Wish List</h2>
    </TabPanel>
         </Tabs>
         </div>
    </div>
  )
}

export default ReadList