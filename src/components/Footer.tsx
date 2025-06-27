
import React from 'react';
import { Facebook, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="custom-orange-gradient py-16 p-20 relative overflow-hidden">
      {/* Scrolling text at top */}
      <div className="absolute top-0 left-0 right-0 bg-white py-6 overflow-hidden">
        <div className="whitespace-nowrap animate-[scroll_20s_linear_infinite]">
          <span className="text-orange-gradient font-bold text-4xl">
            TORONTO-SAUDI WE ARE IN DUBAI-TORONTO-SAUDI WE ARE IN DUBAI-TORONTO-SAUDI WE ARE IN DUBAI-TORONTO-SAUDI WE ARE IN DUBAI-TORONTO-SAUDI WE ARE IN DUBAI-
          </span>
        </div>
      </div>

      <div className="container mx-auto px-5 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <h2 className="text-6xl lg:text-8xl font-black text-shadow-orange text-white mb-6 leading-tight">
              LET'S GET<br/>
              <span className=''>
              SOCIAL
              </span>
              
            </h2>
            <p className="text-xl font-poppins text-white/90 ml-2 mb-8">
              Expert social media marketing agency in Dubai<br/>
              for a constantly connected world.
            </p>
            
            {/* Social icons */}
            <div className="flex space-x-2 ml-2">
              <a href="#" className="w-12 h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Facebook size={20} className="text-orange-600" />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Linkedin size={20} className="text-orange-600" />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Instagram size={20} className="text-orange-600" />
              </a>
            </div>
          </div>

          {/* Right content - Contact info */}
          <div className="text-right pr-16">
            <h3 className="text-2xl font-bold text-white mb-8">ALL WAYS TO REACH OUT</h3>
            
            <div className="space-y-6 font-poppins text-white">
              <div className="flex items-center justify-end space-x-3">
                <span className="text-lg">1207/1208 Mazaya BB2</span>
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-3">
                <span className="text-lg">hello@socialpranaam.ae</span>
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-3">
                <span className="text-lg">+971 4 442 6518</span>
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-16 ml-2 pt-8 border-t border-white/20">
          <p className="text-white/80 text-sm">
            ALL RIGHTS RESERVED - SOCIAL PRANAAM
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
