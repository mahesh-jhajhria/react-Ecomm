// import { MapPin } from "lucide-react";
// import React from "react";
// import { Link, NavLink } from "react-router-dom";
// import { FaCaretDown } from "react-icons/fa";
// import { IoMdCart } from "react-icons/io";
// import {
//   SignedIn,
//   SignedOut,
//   SignInButton,
//   UserButton,
// } from "@clerk/clerk-react";

// function Navbar() {

//     const location = false;
//   return (
//     <div className="py-3  bg-white shadow-2xl ">
//       <div className="max-w-6xl mx-auto flex justify-between items-center">
//         <div className=" flex gap-7 items-center">
//           <Link to={"/"}>
//             {" "}
//             <h1 className="font-semibold text-3xl">
//               <span className="text-red-500 ">Z</span>epto
//             </h1>
//           </Link>

//           <div className="flex gap-1 cursor-pointer text-gray-700 items-center">
//             <MapPin className="text-red-500" />
//             <span>
//               {location ? (
//                 <div>
                 
//                 </div>
//               ) : (
//                 "Add Address"
//               )}
//             </span>
//             <FaCaretDown />
//           </div>
//         </div>
//         <nav className=" flex gap-7 items-center ">
//           <ul className="flex items-center gap-7 font-semibold">
//             <NavLink
//               to={"/"}
//               className={({ isActive }) =>
//                 `${
//                   isActive
//                     ? "border-b-2 transition-all border-red-500"
//                     : "text-black"
//                 } cursor-pointer`
//               }
//             >
//               <li>Home</li>
//             </NavLink>
//             <NavLink
//               to={"/about"}
//               className={({ isActive }) =>
//                 `${
//                   isActive
//                     ? "border-b-2 transition-all border-red-500"
//                     : "text-black"
//                 } cursor-pointer`
//               }
//             >
//               <li> About</li>
//             </NavLink>
//             <NavLink
//               to={"/products"}
//               className={({ isActive }) =>
//                 `${
//                   isActive
//                     ? "border-b-2 transition-all border-red-500"
//                     : "text-black"
//                 } cursor-pointer`
//               }
//             >
//               {" "}
//               <li> Products</li>{" "}
//             </NavLink>
//             <NavLink
//               to={"/contect"}
//               className={({ isActive }) =>
//                 `${
//                   isActive
//                     ? "border-b-2 transition-all border-red-500"
//                     : "text-black"
//                 } cursor-pointer`
//               }
//             >
//               <li> Contact</li>{" "}
//             </NavLink>
//           </ul>
//           <Link to={"/cart"} className="relative">
//             <IoMdCart className="h-7 w-7 " />
//             <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white">
//               0
//             </span>
//           </Link>
//           <div>
//             <SignedOut>
//               <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer" />
//             </SignedOut>
//             <SignedIn>
//               <UserButton />
//             </SignedIn>
//           </div>
//         </nav>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

import { MapPin } from "lucide-react";
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaCaretDown, FaBars, FaTimes } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { useCart } from "@/context/CartContext";

function Navbar() {
  const location = false;
  const { cart } = useCart(); 
  const [menuOpen, setMenuOpen] = useState(false);
 
 

  return (
    <div className="py-3 bg-white shadow-2xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
        {/* Logo + Location */}
        <div className="flex gap-5 items-center">
          <Link to={"/"}>
            <h1 className="font-semibold text-3xl">
              <span className="text-red-500">Z</span>epto
            </h1>
          </Link>

          <div className="hidden sm:flex gap-1 cursor-pointer text-gray-700 items-center">
            <MapPin className="text-red-500" />
            <span>{location ? <div></div> : "Add Address"}</span>
            <FaCaretDown />
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-7 items-center">
          <ul className="flex items-center gap-7 font-semibold">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-2 transition-all border-red-500"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>Home</li>
            </NavLink>
            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-2 transition-all border-red-500"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>About</li>
            </NavLink>
            <NavLink
              to={"/products"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-2 transition-all border-red-500"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>Products</li>
            </NavLink>
            <NavLink
              to={"/contect"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-2 transition-all border-red-500"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>

          <Link to={"/cart"} className="relative">
            <IoMdCart className="h-7 w-7" />
            <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white text-sm">
              {cart.length}
            </span>
          </Link>

          <div>
            <SignedOut>
              <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </nav>

        {/* Mobile Right Side */}
        <div className="flex items-center gap-4 md:hidden">
          <Link to={"/cart"} className="relative">
            <IoMdCart className="h-7 w-7" />
            <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white text-sm">
            {cart.length}
            </span>
          </Link>

          <div>
            <SignedOut>
              <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-40`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-bold text-xl">
            <span className="text-red-500">Z</span>epto
          </h2>
          <button onClick={() => setMenuOpen(false)}>
            <FaTimes size={22} />
          </button>
        </div>

        <ul className="flex flex-col gap-6 py-6 px-6 font-semibold">
          <NavLink to={"/"} onClick={() => setMenuOpen(false)}>
            <li>Home</li>
          </NavLink>
          <NavLink to={"/about"} onClick={() => setMenuOpen(false)}>
            <li>About</li>
          </NavLink>
          <NavLink to={"/products"} onClick={() => setMenuOpen(false)}>
            <li>Products</li>
          </NavLink>
          <NavLink to={"/contact"} onClick={() => setMenuOpen(false)}>
            <li>Contact</li>
          </NavLink>
        </ul>
      </div>

      {/* Overlay for background blur */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </div>
  );
}

export default Navbar;
