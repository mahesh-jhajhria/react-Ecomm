import { useCart } from '@/context/CartContext';
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function CategoryProduct() {
    const navigate = useNavigate();
  
  const [categoryItem, setcategoryItem] = useState([]);
  const prams = useParams()
  const category = prams.category
  console.log(category);

  const getCategoryProduct = async () => {
    try {
      const res = await axios.get(`https://fakestoreapi.in/api/products/category?type=${category}`)
      const categoryData = res.data.products
      setcategoryItem(categoryData);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getCategoryProduct();
  }, [category])
  const {addToCart}= useCart()
  return (
    <div className="max-w-5xl mx-auto p-4">
      <button onClick={()=>navigate("/")} className='bg-black text-white py-1 px-3 rounded-md m-3'>Back</button>

      {categoryItem.map((product, index) => (
        <div 
          key={index} 
          className="flex justify-between items-center border rounded-lg p-4 shadow-md mb-4 bg-white"
        >
          {/* Left side - product details */}
          <div className="flex-1 pr-4">
            <h2 className="text-lg font-semibold">{product.title}</h2>
            <p className="text-gray-600 text-sm">{product.description?.slice(0, 100)}...</p>
            <p className="text-green-600 font-bold mt-2">₹{product.price}</p>
            <button onClick={()=>addToCart(product)} className='bg-red-500 text-white px-3 py-1 rounded-md'>Add ti cart</button>
          </div>

          {/* Right side - product image */}
          <div className="w-[150px] h-[150px] flex-shrink-0">
            <img 
              className="w-full h-full object-contain" 
              src={product.image} 
              alt={product.title} 
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default CategoryProduct
