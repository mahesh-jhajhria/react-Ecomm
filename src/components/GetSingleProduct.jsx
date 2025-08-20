import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrums from "./Breadcrums";
import { IoCartOutline } from "react-icons/io5";

function GetSingleProduct() {
  const [singleProduct, setsingleProduct] = useState();
  const preams = useParams();

  const getSingleProduct = async () => {
    try {
      const res = await axios.get(
        `https://fakestoreapi.in/api/products/${preams.id}`
      );
      const product = res.data.product;
      setsingleProduct(product);
    } catch (error) {}
  };
  useEffect(() => {
    getSingleProduct();
  }, []);

  return (
    <>
      {singleProduct ? (
        <div className="px-4 pb-4 md:px-0">
          <Breadcrums title={singleProduct.title} />
          <div className="max-w-6xl mx-auto md:p-6 grid grid-cols-2 gap-10">
            <div className="w-full">
              <img
                src={singleProduct.image}
                alt={singleProduct.title}
                className="rounded-2xl w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-6">
              <h1 className="md:text-3xl font-bold text-gray-800">
                {singleProduct.title}
              </h1>
              <div className="text-gray-700">
                {singleProduct.brand?.toUpperCase()} /{" "}
                {singleProduct.category.toUpperCase()}/{singleProduct.model}
              </div>
              <h1>${singleProduct.price}</h1>

              <p>{singleProduct.description}</p>
              <div className="flex items-center mt-4">
                <label htmlFor="" className="text-sm font-medium text-gray-700">Quantity:</label>
                <input type="number" min={1} value={1} className="w-20 border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-500"/>

              </div>
              <div className="flex gap-4 mt-4">
                <button className="px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md"><IoCartOutline className="w-6 h-6"/>Add to Cart</button>

              </div>
            </div>
          </div>
        </div>
      ) : (
        <div> </div>
      )}
    </>
  );
}

export default GetSingleProduct;
