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
        <section className="py-6 sm:py-8 lg:py-0 relative max-w-7xl mx-auto">
            <div className="p-8 sm:p-8 md:p-12 lg:p-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* card Section */}
                    <div className="relative animate-slideInLeft grid grid-row-3 gap-12  ">
                        <div className='flex  items-center  gap-4 lg:gap-8'>
                            <div className='bg-blue-800 p-4 lg:p-7 z-[999]  relative rounded-xl flex-shrink-0 -ml-2 lg:-ml-10'>
                                <Facebook className="text-white " />
                            </div>
                            <div className='flex-1 bg-gradient-to-br rounded-3xl   absolute from-purple-600 to-purple-800 p-4 lg:p-8 '>
                                <p className='text-white pl-4'>1.98 billion people, on average, log into Facebook daily, It is the world’s third</p>
                            </div>
                        </div>
                        <div className='flex  items-center  gap-4 lg:gap-8'>
                            <div className='bg-pink-700 p-4 lg:p-7 z-[999]  relative rounded-xl flex-shrink-0 -ml-2 lg:-ml-10'>
                                <Instagram className="text-white " />
                            </div>
                            <div className='flex-1 bg-gradient-to-br rounded-3xl   absolute from-purple-600 to-purple-800 p-4 lg:p-8 '>
                                <p className='text-white pl-4'>1.98 billion people, on average, log into Facebook daily, It is the world’s third</p>
                            </div>
                        </div>
                        <div className='flex  items-center  gap-4 lg:gap-8'>
                            <div className='bg-red-700 p-4 lg:p-7 z-[999]  relative rounded-xl flex-shrink-0 -ml-2 lg:-ml-10'>
                                <Youtube className="text-white " />
                            </div>
                            <div className='flex-1 bg-gradient-to-br rounded-3xl   absolute from-purple-600 to-purple-800 p-4 lg:p-8 '>
                                <p className='text-white pl-4'>1.98 billion people, on average, log into Facebook daily, It is the world’s third</p>
                            </div>
                        </div>
                    </div>
                    {/* Content Section */}
                    <div className="animate-slideInRight">
                        <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
                            <span className="silver-gradient-text">{title1}</span><br />
                            <span className="text-orange-gradient">{title2} </span><br />
                        </h2>

                        <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
                            {subtitle}
                        </p>

                        <div className=" font-trajan-pro px-0 sm:px-8 lg:px-0 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
                            <AnimatedButton text={ButtonTitle} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TitleCardComponent;
