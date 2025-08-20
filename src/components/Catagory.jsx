import React, { useEffect } from "react";
import { getData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";

const Category = () => {
  const { CatagoryOnlyData } = getData();
 const navigate = useNavigate();
  return (
    <div className="bg-[#101829]">
      <div className="max-w-7xl mx-auto flex gap-4 items-center justify-around py-7 px-4">
        {CatagoryOnlyData.map((Item, index) => {
          return (
            <div key={index}>
              <button onClick={()=>navigate(`/Category/${Item}`)} className="bg-red-500 rounded-md px-3 py-1 uppercase bg-gradient-to-r from-red-500 to-purple-500 cursor-pointer">
                {Item}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Category;
