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
          <div className="relative animate-slideInLeft flex w-[325px] h-[330px] sm:w-[400px] sm:h-[400px] lg:w-[525px] lg:h-[530px]">
            <div className="rounded-3xl overflow-hidden relative hover:scale-105 transition-transform duration-500 w-full h-full">
              <img 
                src="/Photos-uploads/videoSectionImage.webp" 
                alt="Social Media Agency in Dubai" 
                width={400}
                height={400}
                className="w-full h-full object-cover"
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
              <span className="silver-gradient-text">What We Do</span><br/>
              <span className="text-orange-gradient"> At Social Pranaam</span><br/>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
            Rooted in Lucknow's rich culture of respect, connection, and storytelling, Social Pranaam is a team of creative minds passionate about helping brands grow. We believe every brand has a story worth telling — and we're here to bring it to life digitally, creatively, and authentically.
            </p>

            <button className="btn-orange-gradient font-trajan-pro px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
            Know More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutVideo;
