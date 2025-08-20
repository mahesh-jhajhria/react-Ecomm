import { useCart } from '@/context/CartContext';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({product}) => {
   const navigete = useNavigate()
   const {addToCart ,CartItem }= useCart()

   console.log(CartItem);
  return (
    <div className='border relative border-gray-100 rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all p-2 h-max'>
        <img src={product.image} alt={product.title} className='bg-gray-100 aspect-square ' onClick={()=>navigete(`/products/${product.id}`)}/>
        <h1 className='line-clamp-2 p-1 font-semibold'>{product.title}</h1>
        <p className='my-1 text-gray-800 font-bold'>${product.price}</p>
        <button onClick={()=>addToCart(product)} className='bg-red-500 justify-center items-center w-full p-1 rounded-lg text-white'>
            Add to Cart
        </button>
    

    </div>
  )
}

export default ProductCard;

