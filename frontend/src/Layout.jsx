import React from 'react';


import { Outlet } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';

export default function Layout() {
 


  return (
    <main className="bg-black text-tertiary min-h-screen flex flex-col">
      <Header />
      <div className="container mx-auto flex-grow">
        <Outlet />
      </div>
      <Footer />
    </main>
  );
}
