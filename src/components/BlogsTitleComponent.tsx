import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';
import AboutUs from '../pages/AboutUs';
import { title } from 'process';


interface aboutusProps {
    title1: string;
    title2: string;
    title3: string;
    title4: string;
    subtitle: string;
    ButtonTitle: string;
    img: string;
    titleColor: string;
}
const BlogsTitleComponent = ({ title1, title2, title3, title4, subtitle, ButtonTitle, img, titleColor }: aboutusProps) => {
    const navigate = useNavigate();
    return (
        <section className="py-4 sm:py-6 lg:py-0 relative max-w-7xl mx-auto">
            <div className="p-2 sm:p-4 md:p-8 lg:p-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-16 items-center">


                    {/* Content Section */}
                    <div className="animate-slideInRight">
                        <div className="text-xl sm:text-2xl md:text-3xl font-poppins leading-loose lg:text-4xl font-black mb-4 sm:mb-6 lg:mb-4">
                            <p className={titleColor + " mb-0 sm:mb-2"}>{title1}</p>
                            <p className={titleColor + " mb-0 sm:mb-2"}>{title2}</p>
                            <p className={titleColor + " mb-0 sm:mb-2"}>{title3}</p>
                            <p className={titleColor + "mb-0 sm:mb-2"}>{title4}</p>
                        </div>

                        <p className={`text-sm sm:text-base md:text-lg lg:text-lg font-poppins ${titleColor} mb-4 sm:mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200`}>
                            {subtitle}
                        </p>

                        <div onClick={() => navigate('/contactus')}>
                            <button className='font-trajan-pro bg-white text-black px-4 sm:px-8 lg:px-4 py-2 sm:py-3 lg:py-1 rounded-full font-bold text-sm sm:text-base lg:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300'>{ButtonTitle}</button>
                        </div>
                    </div>
                    {/* Video/Image Section */}
                    <div className="relative animate-slideInLeft flex ">
                        <div className="rounded-3xl overflow-hidden relative hover:scale-105 transition-transform duration-500 w-full h-48 sm:w-[330px] sm:h-[250px] md:w-[380px] md:h-[300px] lg:w-[495px] lg:h-[400px]">
                            <img
                                src={`/Photos-uploads/${img}`}
                                alt="Social Media Agency in Dubai"
                                className="w-full h-full object-cover"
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

export default BlogsTitleComponent;
