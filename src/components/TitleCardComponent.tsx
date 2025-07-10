import React from 'react';
import { DivideCircle, Facebook, FacebookIcon, Instagram, Play, Youtube } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';
import AboutUs from '../pages/AboutUs';
import { title } from 'process';


interface aboutusProps {
    title1: string;
    title2: string;
    subtitle: string;
    ButtonTitle: string;
    img: string;
}
const TitleCardComponent = ({ title1, title2, subtitle, ButtonTitle, img }: aboutusProps) => {
    const navigate = useNavigate();
    return (
        <section className=" relative max-w-7xl mx-auto">
            <div className="p-4 sm:p-6 md:p-8 lg:p-12 xl:p-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 xl:gap-12 items-center">
                    
                    {/* Content Section */}
                    <div className="animate-slideInRight pl-4 lg:pl-0 ">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-4 sm:mb-6 lg:mb-8 leading-tight">
                            <span className="silver-gradient-text">{title1}</span><br />
                            <span className="text-orange-gradient">{title2} </span><br />
                        </h2>

                        <p className="text-sm sm:text-base md:text-lg lg:text-xl font-poppins text-gray-300 mb-4 sm:mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
                            {subtitle}
                        </p>

                        <div className=" font-trajan-pro px-0 sm:px-8 lg:px-0 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
                            <AnimatedButton text={ButtonTitle} />
                        </div>
                    </div>
                    {/* card Section */}
                    <div className="relative animate-slideInLeft grid grid-rows-3 pl-9 p-8 lg:p-0 lg:pl-10 gap-12 sm:gap-12  lg:gap-16">
                        <div className='flex items-center gap-3  sm:gap-4 lg:gap-6  xl:gap-8'>
                            <div className='bg-gradient-to-br from-[#1877F2] to-[#4267B2] ... p-3 sm:p-4 lg:p-6 xl:p-7 z-[999] relative rounded-xl sm:rounded-xl flex-shrink-0 -ml-6 sm:-ml-2 lg:-ml-6 xl:-ml-10'>
                                <Facebook className="text-white w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                            </div>
                            <div className='flex-1 bg-gradient-to-br rounded-2xl sm:rounded-3xl absolute from-purple-600 to-purple-800 p-3 sm:p-4 lg:p-7 xl:p-7'>
                                <p className='text-white pl-3 sm:pl-7  text-sm sm:text-base lg:text-lg'>1.98 billion people, on average, log into Facebook daily, It is the world's third</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-3 sm:gap-4 lg:gap-6 xl:gap-8'>
                            <div className='bg-gradient-to-br from-[#405DE6] via-[#833AB4] via-[#C13584] via-[#F77737] to-[#FCAF45] p-3 sm:p-4 lg:p-6 xl:p-7 z-[999] relative rounded-lg sm:rounded-xl flex-shrink-0 -ml-6 sm:-ml-2 lg:-ml-6 xl:-ml-10'>
                                <Instagram className="text-white w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                            </div>
                            <div className='flex-1 bg-gradient-to-br rounded-2xl sm:rounded-3xl absolute from-purple-600 to-purple-800 p-3 sm:p-4 lg:p-7 xl:p-7'>
                                <p className='text-white pl-3 sm:pl-7 text-sm sm:text-base lg:text-lg'>1.98 billion people, on average, log into Facebook daily, It is the world's third</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-3 sm:gap-4 lg:gap-6 xl:gap-8'>
                            <div className='bg-gradient-to-br from-[#FF0000] via-[#CC0000] to-[#282828] p-3 sm:p-4 lg:p-6 xl:p-7 z-[999] relative rounded-lg sm:rounded-xl flex-shrink-0 -ml-6 sm:-ml-2 lg:-ml-6 xl:-ml-10'>
                                <Youtube className="text-white w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                            </div>
                            <div className='flex-1 bg-gradient-to-br rounded-2xl sm:rounded-3xl absolute from-purple-600 to-purple-800 p-3 sm:p-4 lg:p-7 xl:p-7'>
                                <p className='text-white pl-3 sm:pl-7 text-sm sm:text-base lg:text-lg'>1.98 billion people, on average, log into Facebook daily, It is the world's third</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TitleCardComponent;
