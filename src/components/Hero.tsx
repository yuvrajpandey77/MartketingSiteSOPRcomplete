import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section id="home" className="min-h-screen rounded-3xl flex items-center justify-center relative overflow-hidden px-4 sm:pl-8 md:pl-12 lg:pl-20">

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative">
          {/* Left content */}
          <div className="text-left animate-slideInLeft">
            <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
              <span className="block text-transparent whitespace-nowrap bg-clip-text text-white">Build real</span>
              <span className="block mt-2 lg:mt-5 text-white whitespace-nowrap">Bonds in the </span>
              <span className="block mt-2 lg:mt-5 text-white whitespace-nowrap">Digital era!</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl ml-0 sm:ml-1 font-poppins text-gray-300 mb-6 lg:mb-8 max-w-lg animate-fadeInUp animate-delay-200">
            Social Pranaam bridges tradition and technology, helping you share respectful greetings, build genuine relationships, and stay emotionally connected — no matter where you are.</p>

            <button className="btn-orange-gradient font-trajan-pro px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
              LET'S GET SOCIAL
            </button>
          </div>

          {/* Right content - Image */}
          <div className="flex animate-slideInRight">
            <div className="relative m-auto lg:left-16 flex">
              <img
                src="/Photos-uploads/MARKETING.jpg"
                alt="Social Media Production"
                className="w-full sm:w-[90%] lg:w-[80%] h-auto max-w-lg rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
