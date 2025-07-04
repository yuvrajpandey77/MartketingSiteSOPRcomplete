import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';
import AboutUs from './AboutUs';

const AboutUs2 = () => {
  const navigate = useNavigate();
  return (
    <section className="py-6 sm:py-8 lg:py-0 relative max-w-7xl mx-auto">
      <div className="p-8 sm:p-8 md:p-12 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Video/Image Section */}
          <div className="relative animate-slideInLeft flex ">
            <div className="rounded-3xl overflow-hidden relative hover:scale-105 transition-transform duration-500w-[250px] h-[300px] sm:w-[330px] sm:h-[325px] lg:w-[525px] lg:h-[530px]">
              <img 
                src="/Photos-uploads/ABoutUS.jpg" 
                alt="Social Media Agency in Dubai" 
                // width={400}
                // height={400}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="animate-slideInRight">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
              <span className="silver-gradient-text">Our team work </span><br/>
              <span className="text-orange-gradient">Leads the way </span><br/>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
            Rooted in Lucknow's rich culture of respect, connection, and storytelling, Social Pranaam is a team of creative minds passionate about helping brands grow.
            </p>

            <div className=" font-trajan-pro px-0 sm:px-8 lg:px-0 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
            <AnimatedButton text={"Know More"}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs2;
