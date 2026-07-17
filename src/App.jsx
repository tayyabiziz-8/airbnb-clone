import React from 'react';
import HomePage from './Pages/HomePage';
import Experiences from './Pages/Experiences';
import Services from './Pages/Services';
import BaseLayout from './components/BaseLayout';
import ProductPageHomes from './Pages/ProductPageHomes';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router';
import ProductPageExp from './Pages/ProductPageExp';

function App() {
  
  return (
    <div>
      <BrowserRouter>
          <Routes>
            <Route element={<BaseLayout/>}>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductPageHomes />} />
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/experience/:id" element={<ProductPageExp />} />
              <Route path="/services" element={<Services />} />
            </Route>
          </Routes>
      </BrowserRouter>
    </div>
);
}

export default App;