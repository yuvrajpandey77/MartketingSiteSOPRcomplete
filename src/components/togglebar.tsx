import React from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';

const Togglebar = () => {
  const navigate = useNavigate();
  return (
    <section id="about" className="p-4 sm:p-8 md:p-12 lg:p-20 bg-gradient-to-b from-purple-600/20 to-purple-900 backdrop-blur-lg ">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ">
          {/* Right content - Navigation Menu */}
          <div className="animate-slideInRight mt-0 lg:-mt-0">
            <div className="bg-purple-700  backdrop-blur rounded-3xl p-6 sm:p-8">
              <div  className=" px-0 sm:px-8 lg:px-0 py-2 sm:py-3 rounded-full font-bold mb-6 sm:mb-8 transition-all font-trajan-pro duration-300 hover:scale-105" >
                <AnimatedButton  text={"#Get In Touch"}/>
              </div>
              
              <nav className="space-y-2 sm:space-y-6">
                <a href="#home" onClick={() => navigate('/')} className="block text-xl sm:text-3xl md:text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  HOME
                </a>
                <a href="#about" onClick={() => navigate('/aboutus')} className="block text-xl sm:text-3xl md:text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  ABOUT US
                </a>
                <a href="#services" onClick={() => navigate('/whatwedo')} className="block text-xl sm:text-3xl md:text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  WHAT WE DO
                </a>
                <a href="#work" className="block text-xl sm:text-3xl md:text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  OUR CLIENTS
                </a>
                <a href="#work" className="block text-xl sm:text-3xl md:text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  OUR WORK
                </a>
                <a href="#blogs" onClick={() => {
                  navigate('/blogs')
                }} className="block text-xl sm:text-3xl md:text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  BLOGS
                </a>
                <a href="#contactus" onClick={() => {
                  navigate('/contactus')
                }} className="block text-xl sm:text-3xl md:text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  Contact us
                </a>
                
              </nav>
            </div>
          </div>





          {/* Left content */}
          <div className="animate-slideInLeft lg:pt-4 sm:pt-8 -pt-[110%]  p-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight text-white">
              
            </h2>
            <p className="hidden lg:block sm:text-lg lg:text-xl text-white/90 mb-0 sm:mb-6 leading-relaxed font-poppins">
              We're your all-in-one social media marketing team —Creatives, Copywriters, Videographers, and Marketing experts. Together, our unique skills come together to create something beautiful.
            </p>
            <p className="text-sm sm:text-base lg:text-lg font-poppins text-white/80 mb-3 lg:mb-8">
              Connect with us today to explore how we can elevate your brand! SAY HELLO TODAY!
            </p>
            <div className="space-y-3 sm:space-y-4 text-white/90">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-sm sm:text-base">3rd Floor, Levana Cyber Height, Gomti Nagar - Lucknow</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-sm sm:text-base">hello@socialpranaam.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-sm sm:text-base">+91 7275206385</span>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
};

export default Togglebar;
