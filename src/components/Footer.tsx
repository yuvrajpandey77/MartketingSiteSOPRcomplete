import React from 'react';
import { Facebook, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="custom-orange-gradient py-8 sm:py-12 lg:py-16 px-4 sm:px-8 md:px-12 lg:p-20 relative overflow-hidden">
      {/* Scrolling text at top */}
      <div className="absolute top-0 left-0 right-0 bg-white py-4 sm:py-6 overflow-hidden">
        <div className="whitespace-nowrap animate-[scroll_5s_linear_infinite]">
          <span className="text-orange-gradient font-bold text-lg sm:text-2xl md:text-3xl lg:text-4xl">
            TORONTO-SAUDI WE ARE IN DUBAI-TORONTO-SAUDI WE ARE IN DUBAI-TORONTO-SAUDI WE ARE IN DUBAI-TORONTO-SAUDI WE ARE IN DUBAI-TORONTO-SAUDI WE ARE IN DUBAI-
          </span>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-5 pt-16 sm:pt-18 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-black text-shadow-orange text-white mb-4 sm:mb-6 leading-tight">
              LET'S GET<br/>
              <span className=''>
              SOCIAL
              </span>
              
            </h2>
            <p className="text-base sm:text-lg lg:text-xl font-poppins text-white/90 ml-0 sm:ml-2 mb-6 sm:mb-8">
              Expert social media marketing agency in Dubai<br/>
              for a constantly connected world.
            </p>
            
            {/* Social icons */}
            <div className="flex space-x-2 ml-0 sm:ml-2">
              <a href="#" className="w-10 sm:w-12 h-10 sm:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Facebook size={18} className="sm:w-5 sm:h-5 text-orange-600" />
              </a>
              <a href="#" className="w-10 sm:w-12 h-10 sm:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Linkedin size={18} className="sm:w-5 sm:h-5 text-orange-600" />
              </a>
              <a href="#" className="w-10 sm:w-12 h-10 sm:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Instagram size={18} className="sm:w-5 sm:h-5 text-orange-600" />
              </a>
            </div>
          </div>

          {/* Right content - Contact info */}
          <div className="text-left lg:text-right pr-0 lg:pr-16">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8">ALL WAYS TO REACH OUT</h3>
            
            <div className="space-y-4 sm:space-y-6 font-poppins text-white">
              <div className="flex items-center justify-start lg:justify-end space-x-3 lg:space-x-reverse">
                <div className="flex flex-row lg:flex-row-reverse items-center space-x-3 lg:space-x-reverse">
                  <div className="w-5 sm:w-6 h-5 sm:h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-base sm:text-lg">3rd Floor, Levana Cyber Height, Gomti Nagar - Lucknow
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-start lg:justify-end space-x-3 lg:space-x-reverse">
                <div className="flex flex-row lg:flex-row-reverse items-center space-x-3 lg:space-x-reverse">
                  <div className="w-5 sm:w-6 h-5 sm:h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-base sm:text-lg">hello@socialpranaam.com
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-start lg:justify-end space-x-3 lg:space-x-reverse">
                <div className="flex flex-row lg:flex-row-reverse items-center space-x-3 lg:space-x-reverse">
                  <div className="w-5 sm:w-6 h-5 sm:h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-base sm:text-lg">Contact. +91 7275206385</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 sm:mt-16 ml-0 sm:ml-2 pt-6 sm:pt-8 border-t border-white/20">
          <p className="text-white/80 text-xs sm:text-sm text-center lg:text-left">
            ALL RIGHTS RESERVED - SOCIAL PRANAAM
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
