import React from 'react'
import Cards from '../components/Cards'
import cardData1 from '../dummydata/srv1';
import cardData2 from '../dummydata/srv1';

export default function HomePage() {
  return (
    <>
      <Cards title="Services in London" cardData={cardData1} route="services"/>
      <Cards title="Services in Los Angeles" cardData={cardData2} route="services"/>
    </>
  )
}