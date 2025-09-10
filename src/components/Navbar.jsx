import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { IoMenu } from "react-icons/io5";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0  left-0 z-50 w-full flex items-center justify-between px-6 md:px-16  py-8 ">
      {/* Logo */}
      <Link class="flex items-center space-x-1">
        <span class=" text-[20px] md:text-[25px] font-bold bg-gradient-to-r from-[#F84565] via-[#D63854] to-white bg-clip-text text-transparent">
          CinemaGo
        </span>
      </Link>

      {/* NavLinks */}
      <div className={`text max-md:absolute  max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex flex-col
       md:flex-row items-center p-0 md:p-3 max-md justify-center gap-8 min-md:px-8 max-md:h-screen min-md:rounded-full backdrop-blur 
        bg-black/70 md:bg-white/10 md:border border-gray-300/20 overflow-hidden transition-[width]  duration-300 ${isOpen ? 'max-md:w-full' : 'max-md:w-0' }`} >
        {/* Close icon */}


        <IoClose className="md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer " onClick={()=> setIsOpen(!isOpen)} />


        <Link  onClick={()=> {scrollTo(0,0), setIsOpen(false)}} to="/">Home</Link>
        <Link onClick={()=> {scrollTo(0,0), setIsOpen(false)}}  to="/movies">Movies</Link>
        <Link onClick={()=> {scrollTo(0,0), setIsOpen(false)}}  to="/home">Theatres</Link>
        <Link onClick={()=> {scrollTo(0,0), setIsOpen(false)}}  to="/">Releases</Link>
        <Link onClick={()=> {scrollTo(0,0), setIsOpen(false)}}  to="/favorites">Favorites</Link>
      </div>

      {/* Search-icon and button */}
      <div className="flex items-center space-x-5 ">
        <div className="">
          <CiSearch className="max-md:hidden w-6 h-6 cursor pointer " />
        </div>

        <div>
          <button className="bg-primary text text-[13px] md:text-[15px] hover:bg-primary-dull  px-6 py-2  md:px-8 md:py-2 border-none  rounded-full transition font-medium cursor pointer ">
            Log in
          </button>
        </div>

        {/* Menu icon */}
        <IoMenu className=" max-md:l-4 md:hidden  w-8 h-8 cursor-pointer " onClick={()=> setIsOpen(!isOpen)} />


      </div>
    </div>
  );
};

export default Navbar;
