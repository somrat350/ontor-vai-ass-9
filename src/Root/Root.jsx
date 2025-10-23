import React from 'react';
import Header from '../components/Header';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

const Root = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header/>
      <div className="grow"><Outlet/></div>
      <Footer/>
    </div>
  );
};

export default Root;