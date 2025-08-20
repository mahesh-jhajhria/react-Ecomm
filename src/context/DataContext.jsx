import axios from "axios";
import { createContext,useContext,useState } from "react";


export const DataContext = createContext(null);

export const DataProvider =({ children})=>{
const [data , setData]= useState();

//fatch all api
const fetchAllProducts = async ()=>{
    try {
        const res = await axios.get('https://fakestoreapi.in/api/products?limit=150')
        const ProductsData = res.data.products
        setData(ProductsData)

    } catch (error) {
     console.log (error)   
    }
}

  const getUniqueCategory = (data, property) => {
    let newVal = data?.map((curElem) => {
      return curElem[property];
    });
    newVal = ["All", ...new Set(newVal)];
    return newVal;
  };

  const CatagoryOnlyData = getUniqueCategory(data, "category");
  const BrandOnlyData = getUniqueCategory(data,"brand")
   return <DataContext.Provider value={{data ,setData ,fetchAllProducts ,CatagoryOnlyData,BrandOnlyData}}>
    {children}
   </DataContext.Provider>
}

export const getData = () => useContext(DataContext)