import { getData } from '@/context/DataContext'
import React from 'react'

const FilterSearch=({ search ,setSearch,category,brand,pricerange,setPriceRange,setBrand,setCategory ,handleCategoryChange,handleBrandChange}) => {
  const {CatagoryOnlyData ,BrandOnlyData}= getData();
  return (
    <div className='bg-gray-100 mt-10 p-4 rounded-md h-max'>
      <input type='text'
       placeholder='Search..'
       value={search}
       onChange={(e)=>setSearch(e.target.value)}
        className='bg-white p-2 rounded-md border-gray-400 border-2'/>

       {/*category only data  */}

       <h1 className='mt-5 font-semibold text-xl'>Category</h1>
       <div className='flex flex-col gap-2 mt-3'>
        {
         CatagoryOnlyData?. map ((item,index)=>{
          return <div key={index} className='flex gap-2'>
            <input type='checkbox'
            value={item}
            name={item}
            checked={category === item}
            onChange={handleCategoryChange}
            />
            <button className='cursor-pointer uppercase'>{item}</button>
            </div>
         })
        }
       </div>
{/* get brand */}
 <h1 className='mt-5 font-semibold text-xl mb-4'>Brand</h1>
      <select name=''
       id=''
       value={brand}
       onChange={handleBrandChange}
       className='px-7 py-1 rounded-lg  bg-white border-2 border-gray-200 '>
        {
          BrandOnlyData?.map ((item,index)=>{
           return  <option key={index} value={item}>{item.toUpperCase()}</option>
          })
        }
      </select>
      {/* price range */}
       <h1 className='mt-5 font-semibold text-xl mb-4'>Price Range</h1>
       <div className='flex flex-col gap-2'>
        <label htmlFor=''> Price Range:${pricerange[0]} - ${pricerange[1]}</label>
        <input type='range'
        id=''
        min="0"
        max="5000"
         value={pricerange[1]}
         onChange={(e)=>setPriceRange([pricerange[0],
           Number(e.target.value)])}
         />
      </div>
      <button className='bg-red-500 px-4 py-1 mt-4 rounded-md text-white' onClick={ ()=>{setBrand("All"); setCategory("All"); setPriceRange([0,5000]); setSearch('')}}>
        Reset Filters
      </button>
    </div>
  )
}

export default FilterSearch