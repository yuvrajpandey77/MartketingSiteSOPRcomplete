import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';

const PortFolioAnimation = () => {
    const navigate = useNavigate();
    return (
        <section className="bg-gradient-to-b  from-purple-800/70 to-purple-900/20  rounded-3xl mx-auto max-w-6xl relative lg:mx-auto overflow-hidden">
            <div className="">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10  items-center">

                    {/*so bro this is the image section*/}
                    <div className="relative  h-[400px] sm:h-[500px] lg:h-[600px] animate-slideInLeft  sm:px-6 lg:px-0 w-[150%] lg:w-[150%] tilt-clip pl-20 sm:pl-8 lg:pl-20" >
                        <div className='tilt-left'>
                        <div className="infinite-scroll-vertical">
                            <div className="flex gap-2 sm:gap-3 lg:gap-6 overflow-x-auto">
                                <div className="flex flex-col gap-4 sm:gap-6 lg:gap-18">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[10%] sm:-mt-[15%] lg:-mt-[20%]">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[20%] sm:-mt-[30%] lg:-mt-[40%]">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                                <div className="flex flex-col gap-4 sm:gap-6">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[10%] sm:-mt-[15%] lg:-mt-[20%]">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[20%] sm:-mt-[30%] lg:-mt-[40%]">
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.webp"
                                        alt="Social Media Agency in Dubai"
                                        className="w-full h-[220px] sm:w-[388.42px] sm:h-[468.24px] rounded-3xl object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                        </div>
                    </div>
                    {/* Content Section */}
                    <div className="animate-slideInRight pr-10 p-5  lg:pr-10 lg:p-0 lg:px-0">
                        <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
                            <span className="silver-gradient-text">What We've</span><br />
                            <span className="silver-gradient-text">Done at </span><br />
                            <span className="text-orange-gradient">Social Pranaam </span>

                        </h2>

                        <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 lg:mb-8 leading-relaxed font-poppins">
                        From bold branding and eye-catching designs to impactful campaigns and compelling digital content, each project reflects our passion for innovation and results-driven strategy.                        </p>

                    <div className=" font-trajan-pro px-0  sm:px-8 lg:px-0 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg " onClick={()=> {navigate('aboutus')}}>
                        <AnimatedButton text={"Explore More"}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PortFolioAnimation;
