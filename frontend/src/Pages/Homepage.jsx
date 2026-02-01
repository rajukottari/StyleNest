import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Hero from '../Components/Hero';
import Popular from '../Components/Popular';

import New from '../Components/New';
import Offer from '../Components/Offer';

const Homepage = () => {
  

  return (
    <>
      <Hero />
      <Popular  />
      <Offer />
      <New  />
    </>
  );
};

export default Homepage;
