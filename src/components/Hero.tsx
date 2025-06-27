import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section id="home" className="min-h-screen  rounded-3xl flex items-center justify-center relative overflow-hidden pl-20 ">
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Top Left Thread */}
        <svg className="absolute top-0 left-0 w-80 h-80 opacity-40 animate-[threadWiggle_6s_ease-in-out_infinite]" viewBox="0 0 320 320">
          <path
            d="M20 160 Q 160 20 300 160 Q 160 300 20 160"
            stroke="rgba(120, 16, 216, 0.4)"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        {/* Bottom Right Thread */}
        <svg className="absolute bottom-0 right-0 w-64 h-64 opacity-30 animate-[threadFade_8s_ease-in-out_infinite]" viewBox="0 0 256 256">
          <path
            d="M40 128 Q 128 40 216 128 Q 128 216 40 128"
            stroke="rgba(147, 51, 234, 0.3)"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        {/* Add more SVGs for more threads if desired */}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center relative">
          {/* Left content */}
          <div className="text-left animate-slideInLeft">
            <h1 className="text-6xl lg:text-6xl font-black mb-5 leading-tight">
              <span className="text-transparent whitespace-nowrap bg-clip-text text-white">Greet Digitally.</span>
              <br />
              <span className="text-white whitespace-nowrap">Connect Personally.</span>
            </h1>

            <p className="text-xl font-poppins text-gray-300 mb-8 max-w-lg animate-fadeInUp animate-delay-200">
              At Social Pranaam, we believe in blending the warmth of Indian culture with the speed and power of the digital world. <span className="text-purple-400 font-bold">#ConnectSocial</span>
            </p>

            <button className="btn-orange-gradient font-poppins px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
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
