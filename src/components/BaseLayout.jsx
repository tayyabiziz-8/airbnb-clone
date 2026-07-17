import React from 'react'
import Navbar from './NavBar';
import { Outlet } from 'react-router';
import Footer from './Footer';

const BaseLayout = () => {
  return (
    <>
      <Navbar/>
      <Outlet/>
      <Footer/>
    </>
  )
};
export default BaseLayout;