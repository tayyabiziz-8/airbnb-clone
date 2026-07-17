import React from 'react'
import Cards from '../components/Cards'
import cardData1 from '../dummydata/exp1';
import cardData2 from '../dummydata/city2';
import cardData3 from '../dummydata/city3';

export default function Experiences() {
  return (
    <>
      <Cards title="Airbnb Originals" cardData={cardData1} route="experience"/>
      <p className="font-[Roboto,Helvetica,sans-serif] pl-14 py-4 gap-3 mb-3 max-md:justify-between text-3xl font-semibold max-md:pl-4 max-md:w-82">Popular with travelers from your area</p>
      <Cards title="Experiences in Kuala Lumpur" cardData={cardData2} route="experience"/>
      <Cards title="Experiences in London" cardData={cardData3} route="experience"/>
    </>
  )
};