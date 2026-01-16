import React from 'react'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from '../pages/Root/Root';
import Error from '../pages/Error/Error';
import Home from '../pages/Home/Home';
import about from '../pages/about/about';
import BookDetails from '../pages/BookDetails/BookDetails';
import ReadList from '../assets/ReadList/ReadList';


export const router = createBrowserRouter([
  {
    path:"/",
    Component:Root,
    errorElement:<Error></Error>,
    children: [
        {
            index: true,
            loader: () => fetch("/booksData.json"),
            path:"/",
            Component:Home
        },
        {
          path:'/about',
          Component:about
        },
        {
          path:'/readList',
          loader: () => fetch("/booksData.json"),
          Component:ReadList
        },
        {
          path:'/bookDetails/:id',
          loader: () => fetch("/booksData.json"),
          Component: BookDetails
        }
    ]
  },
])