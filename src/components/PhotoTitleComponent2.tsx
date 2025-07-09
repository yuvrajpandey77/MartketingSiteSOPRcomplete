import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';
import AboutUs from '../pages/AboutUs';
import { title } from 'process';


interface aboutusProps {
  title1: string;
  title2: string;
  subtitle:string;
  ButtonTitle: string;
  img:string;
}
const PhotoTitleComponent2 = ({title1,title2 , subtitle,ButtonTitle,img}:aboutusProps) => {
  const navigate = useNavigate();
  return (
    <section className="py-6 sm:py-8 lg:py-0 relative max-w-7xl mx-auto">
      <div className="p-8 sm:p-8 md:p-12 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          

          {/* Content Section */}
          <div className="animate-slideInRight">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
              <span className="silver-gradient-text">{title1}</span><br/>
              <span className="text-orange-gradient">{title2} </span><br/>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
              {subtitle}
            </p>

            <div className=" font-trajan-pro px-0 sm:px-8 lg:px-0 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
            <AnimatedButton text={ButtonTitle}/>
            </div>
          </div>
            {/* Video/Image Section */}
          <div className="relative animate-slideInLeft lg:pl-6 flex ">
            <div className="rounded-3xl overflow-hidden relative hover:scale-105 transition-transform duration-500w-[250px] h-[300px] sm:w-[330px] sm:h-[325px] lg:w-[525px] lg:h-[530px]">
              <img 
                src={`/Photos-uploads/${img}`} 
                alt="Social Media Agency in Dubai" 
                // width={400}
                // height={400}
                className="w-full h-full  object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                
              </div>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
};

export default PhotoTitleComponent2;
