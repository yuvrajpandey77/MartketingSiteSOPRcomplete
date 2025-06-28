import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutVideo = () => {
  const navigate = useNavigate();
  return (
    <section className="py-6 sm:py-8 lg:py-10 relative max-w-7xl mx-auto">
      <div className="p-8 sm:p-8 md:p-12 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Video/Image Section */}
          <div className="relative animate-slideInLeft">
            <div className="rounded-3xl overflow-hidden relative hover:scale-105 transition-transform duration-500">
              <img 
                src="/Photos-uploads/7448863e-3910-4370-8c04-4a6e29eb28e9.png" 
                alt="Social Media Agency in Dubai" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-16 sm:w-18 lg:w-20 h-16 sm:h-18 lg:h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                  <Play size={24} className="sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white ml-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="animate-slideInRight">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
              <span className="text-white">WHAT WE DO</span><br/>
              <span className="text-white">AT OUR </span>
              <span className="text-orange-gradient">SOCIAL</span><br/>
              <span className="text-orange-gradient ">MEDIA AGENCY</span><br/>
              <span className="text-orange-gradient">IN DUBAI</span>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
              We're a team of creatives excelling in the social media sphere. We're the full package - the guys and girls to take your Dubai social media game to the next level. And with 4.8 billion social media users worldwide, you can't afford to let your game go stale. So, get in touch today - you know you want to.
            </p>

            <button className="btn-orange-gradient font-trajan-pro px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
              LET'S GET SOCIAL
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutVideo;
