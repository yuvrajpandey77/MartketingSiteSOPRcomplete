import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import '../index.css'
import AnimatedButton from "./ui/AnimatedButton";

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="home" className=" hero-bg min-h-screen rounded-3xl  flex items-center  justify-center relative overflow-hidden px-4 sm:pl-8 md:pl-12 lg:pl-20 ">

      <div className="container mx-auto px-4 sm:px-6  relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative">
          {/* Left content with animated SVG cloud */}
          <div className="text-left animate-slideInLeft relative">
            {/* Animated SVG Cloud as background */}
            {/* <div className="absolute inset-0 -z-10  pointer-events-none animate-cloud-float">
              <svg className="w-full h-full" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="cloudGlow">
                    <feGaussianBlur stdDeviation="10" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {/* Abstract cinema-inspired wave vector */}
                {/* <path
                  opacity="0.2"
                  d="M20,100 Q100,10 200,100 T380,120 Q500,190 600,100"
                  stroke="white"
                  strokeWidth="8"
                  fill="none"
                  filter="url(#cloudGlow)"
                />
                {/* Optional: Add more lines for a filmstrip effect */}
                {/* <path
                  opacity="0.15"
                  d="M60,120 Q140,40 240,120 T420,120 Q540,170 560,120"
                  stroke="white"
                  strokeWidth="4"
                  fill="none"
                  filter="url(#cloudGlow)"
                />
              </svg>
            </div>  */}
            <h1 className="text-4xl sm:text-4xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight  relative">
              <span className="block text-transparent text-outline  bg-clip-text silver-gradient-text">Building Bonds</span>
              <span className="block  lg:mt-2 text-shadow-orange text-orange-gradient whitespace-nowrap">Digitally!</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl ml-0 sm:ml-1 font-poppins text-gray-300 mb-6 lg:mb-8 max-w-lg animate-fadeInUp animate-delay-200 relative">
            At Social Pranaam, we help brands grow by connecting with the right audience — authentically, creatively, and consistently.</p>
           
            <span className=" font-trajan-pro px-0 lg:px-1 sm:px-8 py-0 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300 relative" onClick={() => navigate('/contactus')}>
            <AnimatedButton text={"Let's Build Together"} />
            </span>
          </div>

          {/* Right content - Image */}
          <div className="flex animate-slideInRight">
            <div className="relative m-auto lg:right-8 flex w-[325px] h-[330px] sm:w-[400px] sm:h-[400px] lg:w-[525px] lg:h-[530px]">
              <img
                src="/Photos-uploads/MARKETING.webp"
                alt="Social Media Production"
                className="w-full h-full object-cover rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes cloud-float {
          0%, 100% { 
            transform: translate(-80px, 0) rotate(0deg) scale(1.5); 
          }
          25% { 
            transform: translate(-100px, -90px) rotate(5deg) scale(1.5); 
          }
          50% { 
            transform: translate(-90px, 0px) rotate(0deg) scale(1.5); 
          }
          75% { 
            transform: translate(-100px, -80px) rotate(90deg) scale(1.5); 
          }
        }
        .animate-cloud-float {
          animation: cloud-float 15s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
