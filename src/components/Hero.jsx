import React from 'react'
import {assets} from "../assets/assets"
import { SlCalender } from "react-icons/sl";
import { FaArrowRightLong } from "react-icons/fa6";
import { LuClock5 } from "react-icons/lu";



const Hero = () => {
  return (
    <div className='flex flex-col items-start justify-center gap-4 bg-black/70 px-6 md:px-16 lg:px-40 bg-[url("/backgroundImage.png")] bg-cover bg-center h-screen '>
       
       <img src={assets.marvelLogo} alt="/" className='max-h-11 mt-12  h-5  lg:h-11  md:mt-20 '/> 
       <h1 className='text-[30px] text   md:text-[70px] md:leading-18 font-semibold  '>Guardians of the Galaxy</h1>
        

        <div className='flex items-center md:gap-2 gap-4 text-gray-300'>

          <div className='flex text-[14px] flex-row space-x-1 md:space-x-2'>
            <span>Action</span>
            <span>|</span>
            <span>Adventure</span>
            <span>|</span>
            <span> Sci-Fi</span>

          </div>
            <div className='flex items-center ml-1  md:ml-4 gap-2 md:gap-4 '>
                <SlCalender className='flex w-3.5 h-3.5  md:w-4.5 md:h-4.5 text-[8px] '  /> 2018
            </div>

            <div className='flex items-center ml-1  gap-2 md:gap-4 '>
                <LuClock5  className='flex w-3.5 h-3.5 md:w-4.5 md:h-4.5 text-[8px] ' /> 2h 8m
            </div>
        </div>
          <p className='max-w-xl  text-[15px]  md:text-[20px] mb-[20px] text-gray-300'>In a post-apocalyptic world where cities ride on wheels and consume each other to survive , two people meet in London and try to stop a conspiracy </p>
          <div className='flex items-center bg-[#F84565]    hover:bg-primary-dull  px-4 py-2  md:px-4 md:py-4  rounded  cursor-pointer '>

          <button className=" flex items-center  ">
            <div className='text text-[13px] md:text-[16px] font-medium  mr-4 '>
                  Explore Movies
            </div>
       
            <FaArrowRightLong />
          </button>

          </div>
    </div>
  )
}

export default Hero
