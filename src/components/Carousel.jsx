import React, {  useEffect } from "react";
import {  getData } from "../context/DataContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import Catagory from "./Catagory";
function Carousel() {
  const SamplePrevArrow = (props) => {
    const { className, style, onClick } = props;
    return (
      <div
        onClick={onClick}
        className={`arrow ${className}`}
        style={{ zIndex: 3 }}
      >
        <AiOutlineArrowLeft
          className="arrow"
          style={{
            ...style,
            display: "block",
            borderRadius: "50px",
            background: "#f53347",
            color: "white",
            position: "absolute",
            padding: "2px",
            height: "40px",
            width: "40px",
            left: "50px",
          }}
          // onMouseOver="this.style.backgroundColor=#555"
        />
      </div>
    );
  };

  const SampleNextArrow = (props) => {
    const { className, style, onClick } = props;
    return (
      <div
        onClick={onClick}
        className={`arrow ${className}`}
        style={{ zIndex: 3 }}
      >
        <AiOutlineArrowRight
          className="arrow"
          style={{
            ...style,
            display: "block",
            borderRadius: "50px",
            background: "#f53347",
            color: "white",
            position: "absolute",
            padding: "2px",
            height: "40px",
            width: "40px",
            right: "50px",
          }}
          // onMouseOver="this.style.backgroundColor=#555"
        />
      </div>
    );
  };

  var settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    speed: 500,
    pauseOnHover: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow to="next" />,
    prevArrow: <SamplePrevArrow to="prev" />,
  };

  const { data, fetchAllProducts } = getData();
 
  useEffect(() => {
    fetchAllProducts();
  }, []);
  return (
    <div className="max-w-full overflow-hidden">
      <Slider {...settings}>
        {data?.slice(0, 7)?.map((item, index) => {
          return (
            <div
              key={index}
              className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10"
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center h-auto md:h-[550px] px-4 py-3 md:py-0">
                {/* Text section */}
                <div className="space-y-4 text-center md:text-left">
                  <h3 className="text-red-500 font-semibold text-sm md:text-base">
                    Powering your world with the best in Electronics
                  </h3>
                  <h1 className="text-2xl md:text-4xl font-bold uppercase line-clamp-3 md:w-[500px] text-white">
                    {item.title}
                  </h1>
                  <p className="text-sm md:text-base md:w-[500px] line-clamp-3 text-gray-300">
                    {item.description}
                  </p>
                  <button className="bg-gradient-to-r from-red-500 to-purple-500 text-white px-4 py-2 rounded-md cursor-pointer">
                    Shop Now
                  </button>
                </div>

                {/* Image section */}
                <div>
                  <img
                    src={item.image}
                    // alt={item.title}
                    className="rounded-full w-[250px] md:w-[400px] lg:w-[500px] hover:scale-105 transition-all shadow-2xl shadow-red-400 mx-auto"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
      <Catagory/>
    </div>
  );
}

export default Carousel;
