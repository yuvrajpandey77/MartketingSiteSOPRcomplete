import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';

const EmployeeAnimation = () => {
    const navigate = useNavigate();
    return (
        <section className="bg-gradient-to-b  from-purple-800/70 to-purple-900/20 rounded-3xl relative max-w-6xl mx-auto overflow-hidden">  
            <div className="">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* Content Section */}
                    <div className="animate-slideInRight   lg:py-0 p-5 lg:p-0 sm:px-6 lg:pl-10">
                        <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 mt-5 lg:mt-0 lg:mb-8 leading-tight">
                            <span className="silver-gradient-text text-nowrap">Meet the  </span><br />
                            <span className="text-orange-gradient">Social Pranaam Team</span>
                        </h2>

                        <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
                        We're a creative family driven by passion and purpose. From strategy to storytelling, each of us brings something unique — all united by one goal: connecting brands with people in meaningful ways. 

                        </p>

                        <div className=" font-trajan-pro px-0 sm:px-8 lg:px-0 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
                        <AnimatedButton text={"Join Our Team"} />
                        </div>
                    </div>
                    {/*so bro this is the image section*/} 
                    <div className="relative -mt-6 h-[280px] sm:h-[500px] lg:h-[600px] overflow-hidden animate-slideInLeft px-0 sm:px-6 lg:px-0 dissolve-top">
                        <div className="infinite-scroll-up">
                            <div className="flex gap-2 sm:gap-3">
                                <div className="flex flex-col gap-4 sm:gap-6">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-[4rem] h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[10%] sm:-mt-[15%] lg:-mt-[20%]">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-[4rem] h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[20%] sm:-mt-[30%] lg:-mt-[40%]">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-[4rem] h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                                <div className="flex flex-col gap-4 sm:gap-6">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-[4rem] h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[10%] sm:-mt-[15%] lg:-mt-[20%]">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-[4rem] h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[20%] sm:-mt-[30%] lg:-mt-[40%]">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-[4rem] h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-[4rem]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EmployeeAnimation;
