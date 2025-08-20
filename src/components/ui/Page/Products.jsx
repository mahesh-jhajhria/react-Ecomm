// import FilterSearch from "@/components/FilterSearch";
// import Pagination from "@/components/Pagination";
// import ProductCard from "@/components/ProductCard";
// import { getData } from "@/context/DataContext";
// import React, { useEffect, useState } from "react";

// function Products() {
//   const { data, fetchAllProducts } = getData();
//   const [search, setSearch ]=useState("")
//   const [category,setCategory]=useState("All")
//   const [brand,setBrand]=useState("All")
//   const [pricerange , setPriceRange]=useState([0,5000])
//   const [page , setPage]= useState(1)


//   useEffect(() => {
//     fetchAllProducts();
//     window.scrollTo(0,0)
//   }, []);

//   const handleCategoryChange =(e)=>{
//     setCategory(e.target.value)
//     setPage(1)
//   }

//     const handleBrandChange =(e)=>{
//     setBrand(e.target.value)
//     setPage(1)
//   }

//    const pageHandler =(selectedPage)=>{
//     setPage (selectedPage)
//    }

//   const filtereData = data?.filter ((item)=>
//     item.title.toLowerCase().includes(search.toLowerCase())&&
//   (category==="All" || item.category === category)&&
//   (brand === "All" || item.brand === brand)&&
//   item.price >= pricerange[0] && item.price <= pricerange[1]

//   );

//     const dynamicPage = Math.ceil(filtereData?.length / 8);
//   return (
    
    
//     <div>
//       <div className="max-w-6xl mx-auto px-4 mb-10">
//         {data?.length > 0 ? (
//           <>
//           <div className="flex gap-8">
//             <FilterSearch  search={search} setSearch={setSearch} category={category} setCategory={setCategory}
//              brand={brand} setBrand={setBrand} pricerange={pricerange} setPriceRange={setPriceRange} handleCategoryChange={handleCategoryChange} handleBrandChange={handleBrandChange} />
//             <div className="grid grid-cols-4 mt-10 gap-5">
//               {
//               filtereData?.slice(page * 8 - 8 , page *8).map((product, index) => {
//                 return <ProductCard key={index} product={product} />;
//               })}
//             </div>
            
//           </div>
//           <div className="flex justify-center">
//          <Pagination page={page} pageHandler={pageHandler} dynamicPage={dynamicPage}  />
//           </div>
        
//           </>
//         ) : (
//           <div className="flex items-center justify-center h-[400px]">
//             <video muted autoPlay loop>
//               <source
//                 src="https://superstorefinder.net/support/wp-content/uploads/2018/01/elastic.gif"
//                 type="video/webm"
//               />
//             </video>
//           </div>
//         )}
//       </div>
//     </div>

//   );
// }

// export default Products;
import FilterSearch from "@/components/FilterSearch";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import { getData } from "@/context/DataContext";
import React, { useEffect, useState } from "react";

function Products() {
  const { data, fetchAllProducts } = getData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [pricerange, setPriceRange] = useState([0, 5000]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchAllProducts();
    window.scrollTo(0, 0);
  }, []);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1);
  };

  const handleBrandChange = (e) => {
    setBrand(e.target.value);
    setPage(1);
  };

  const pageHandler = (selectedPage) => {
    setPage(selectedPage);
  };

  const filtereData = data?.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category) &&
      (brand === "All" || item.brand === brand) &&
      item.price >= pricerange[0] &&
      item.price <= pricerange[1]
  );

  const dynamicPage = Math.ceil(filtereData?.length / 8);

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 mb-10">
        {data?.length > 0 ? (
          <>
            {/* Filter + Products Grid */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Filters */}
              <div className="lg:w-1/4 w-full">
                <FilterSearch
                  search={search}
                  setSearch={setSearch}
                  category={category}
                  setCategory={setCategory}
                  brand={brand}
                  setBrand={setBrand}
                  pricerange={pricerange}
                  setPriceRange={setPriceRange}
                  handleCategoryChange={handleCategoryChange}
                  handleBrandChange={handleBrandChange}
                />
              </div>

              {/* Products Grid */}
              <div className="lg:w-3/4 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 mt-6 lg:mt-0">
                  {filtereData
                    ?.slice(page * 8 - 8, page * 8)
                    .map((product, index) => {
                      return <ProductCard key={index} product={product} />;
                    })}
                </div>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <Pagination
                page={page}
                pageHandler={pageHandler}
                dynamicPage={dynamicPage}
              />
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-[400px]">
            <video muted autoPlay loop>
              <source
                src="https://superstorefinder.net/support/wp-content/uploads/2018/01/elastic.gif"
                type="video/webm"
              />
            </video>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
