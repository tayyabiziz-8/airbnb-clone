import React from 'react'
import Cards from '../components/Cards'
import cardData1 from '../dummydata/city1';
import cardData2 from '../dummydata/city2';
import cardData3 from '../dummydata/city3';

export default function HomePage() {
  return (
    <>
      <Cards title="Stay in Rawalpindi" cardData={cardData1} route="product"/>
      <Cards title="Available in Murree this week" cardData={cardData2} route="product"/>
      <Cards title="Places in Lahore" cardData={cardData3} route="product"/>
    </>
  )
}