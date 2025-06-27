import React from 'react';
import { useNavigate } from 'react-router-dom';

const Togglebar = () => {
  const navigate = useNavigate();
  return (
    <section id="about" className="p-20 relative bg-gradient-to-r from-purple-600 to-purple-800">
      <div className="container mx-auto px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center ">
          {/* Left content */}
          <div className="animate-slideInLeft">
            <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight text-white">
              ABOUT US
            </h2>
            <p className="text-xl text-white/90 mb-6 leading-relaxed font-poppins">
              We're your all-in-one social media marketing team —Creatives, Copywriters, Videographers, and Marketing experts. Together, our unique skills come together to create something beautiful.
            </p>
            <p className="text-lg font-poppins text-white/80 mb-8">
              Connect with us today to explore how we can elevate your brand! SAY HELLO TODAY!
            </p>
            
            <div className="space-y-4 text-white/90">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>1207/1208 Mazaya BB2</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>hello@socialpranaam.ae</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>+971 4 442 6518</span>
              </div>
            </div>
          </div>

          {/* Right content - Navigation Menu */}
          <div className="animate-slideInRight">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
              <button className="btn-orange-gradient px-8 py-3 rounded-full font-bold mb-8 transition-all font-poppins duration-300 hover:scale-105" onClick={() => navigate('/contactus')}>
                #LETS GET SOCIAL
              </button>
              
              <nav className="space-y-6">
                <a href="#home" className="block text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  HOME
                </a>
                <a href="#about" className="block text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  ABOUT US
                </a>
                <a href="#services" className="block text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  WHAT WE DO
                </a>
                <a href="#work" className="block text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  OUR CLIENTS
                </a>
                <a href="#work" className="block text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  OUR WORK
                </a>
                <a href="#blogs" className="block text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  BLOGS
                </a>
                <a href="#contact" className="block text-4xl font-black text-white hover:text-white/80 transition-colors duration-300">
                  GET IN TOUCH
                </a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Togglebar;
