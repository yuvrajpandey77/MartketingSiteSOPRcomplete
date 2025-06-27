import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section id="home" className="min-h-screen  rounded-3xl flex items-center justify-center relative overflow-hidden pl-20 ">


      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center relative">
          {/* Left content */}
          <div className="text-left animate-slideInLeft">
            <h1 className="text-4xl lg:text-6xl font-black  mb-8 leading-tight">
              <span className="block text-transparent whitespace-nowrap bg-clip-text text-white">BUILD REAL</span>
              <span className="block mt-5 text-white whitespace-nowrap">BONDS IN THE</span>
              <span className="block mt-5 text-white whitespace-nowrap">DIGITAL ERA!</span>
            </h1>

            <p className="text-xl ml-1 font-poppins text-gray-300 mb-8 max-w-lg animate-fadeInUp animate-delay-200">
            Social Pranaam bridges tradition and technology, helping you share respectful greetings, build genuine relationships, and stay emotionally connected — no matter where you are.</p>

            <button className="btn-orange-gradient font-trajan-pro px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
              LET'S GET SOCIAL
            </button>
          </div>

          {/* Right content - Image */}
          <div className="flex animate-slideInRight">
            <div className="relative m-auto left-16 flex">
              <img
                src="/Photos-uploads/MARKETING.jpg"
                alt="Social Media Production"
                className="w-[80%]  h-[100%] max-w-lg rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
