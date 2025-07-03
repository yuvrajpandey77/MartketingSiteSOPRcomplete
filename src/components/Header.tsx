import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1e0b31]">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center pl-6 sm:pl-12 md:pl-12 lg:pl-20 ml-0 sm:ml-2 md:ml-5 mt-2 sm:mt-3 lg:mt-5">
            <img 
            onClick={async() => {
              navigate('/')
            }}
              src="/Photos-uploads/social pranaam.webp" 
              alt="Social Pranaam" 
              className="h-10 sm:h-10 lg:h-12 w-auto cursor-pointer"
            />
          </div>
          <div className='flex  sm:mr-8 md:mr-12 lg:mr-20 mt-2 sm:mt-3 lg:mt-'>
          <div onClick={async() =>{
              navigate('/contactus')
            }} className="hidden sm:hidden md:hidden lg:block  font-trajan-pro px-3 sm:px-4 md:px-5 sm:text-base  py-2 rounded-full font-bold transition-all duration-300 hover:scale-105 cursor-pointer">
              <AnimatedButton text={"Let's Talk"}/>
            </div>
          </div>
          {/* Desktop Navigation */}
          
            {/* <a href="#home" className="text-white hover:text-purple-400 transition-colors duration-300">
              Home
            </a>
            <a href="#services" className="text-white hover:text-purple-400 transition-colors duration-300">
              Services
            </a>
            <a href="#about" className="text-white hover:text-purple-400 transition-colors duration-300">
              About
            </a>
            <a href="#work" className="text-white hover:text-purple-400 transition-colors duration-300">
              Our Work
            </a>
            <a href="#blogs" className="text-white hover:text-purple-400 transition-colors duration-300">
              Blogs
            </a>
            <a href="#contact" className="text-white hover:text-purple-400 transition-colors duration-300">
              Contact
            </a> */}
           
    

        </div>
      </div>
    </header>
  );
};

export default Header;
