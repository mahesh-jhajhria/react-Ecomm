import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/ui/Page/Home.jsx";
import About from "./components/ui/Page/About.jsx";
import Cart from "./components/ui/Page/Cart.jsx";
import Contect from "./components/ui/Page/Contect.jsx";
import Products from "./components/ui/Page/Products.jsx";
import Navbar from "./components/Navbar.jsx";
import axios from "axios";
import Footer from "./components/Footer.jsx";
import GetSingleProduct from "./components/GetSingleProduct.jsx";
import CategoryProduct from "./components/ui/Page/CategoryProduct.jsx";

const App = () => {
//  const [ location , setLocation]= useState();
  
//  const getLocation =  async ()=>{
//     navigator.geolocation.getCurrentPosition(async Pos =>{
//       const {latitude , longitude} = Pos.coords 
     
      
//       const url =`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`

//       try {
//         const location = await axios.get(url)
//         const exactLocation = location.data.address
//          setLocation(exactLocation)
        
//       } catch (error) {
//         console.log("location error")
//       }

//     })
//   }



//   useEffect (()=>{
//     getLocation()
//   },[])
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contect" element={<Contect />} />
          <Route path="/Category/:category" element={<CategoryProduct/>}/>
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<GetSingleProduct />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
