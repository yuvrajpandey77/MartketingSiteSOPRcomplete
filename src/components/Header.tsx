import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 purple-600/20  backdrop-blur">
      <div className="container mx-auto   px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center pl-20 ml-5 mt-5">
            <img 
              src="/Photos-uploads/social pranaam.png" 
              alt="Social Pranaam" 
              className="h-12 w-auto"
            />
          </div>
          <div className='flex mr-20 mt-5 '>
          <button onClick={async() =>{
              navigate('/contactus')
            }} className="btn-orange-gradient font-poppins px-6 text-lg py-2 rounded-full font-bold transition-all duration-300 hover:scale-105">
              Let's talk
            </button>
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
           
    

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden  text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4 animate-slideInRight">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-white hover:text-purple-400 transition-colors duration-300 animate-fadeInUp animate-delay-100">
                Home
              </a>
              <a href="#services" className="text-white hover:text-purple-400 transition-colors duration-300 animate-fadeInUp animate-delay-200">
                Services
              </a>
              <a href="#about" className="text-white hover:text-purple-400 transition-colors duration-300 animate-fadeInUp animate-delay-300">
                About
              </a>
              <a href="#work" className="text-white hover:text-purple-400 transition-colors duration-300 animate-fadeInUp animate-delay-400">
                Our Work
              </a>
              <a href="#blogs" className="text-white hover:text-purple-400 transition-colors duration-300 animate-fadeInUp animate-delay-500">
                Blogs
              </a>
              <a href="#contact" className="text-white hover:text-purple-400 transition-colors duration-300 animate-fadeInUp animate-delay-600">
                Contact
              </a>
              <button className="btn-orange-gradient px-6 py-2 rounded-full font-bold w-fit animate-fadeInUp animate-delay-700">
                CONTACT US
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
