import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmployeeAnimation = () => {
    const navigate = useNavigate();
    return (
        <section className=" relative max-w-7xl mx-auto ">  
            <div className="p-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Content Section */}
                    <div className="animate-slideInRight">
                        <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
                            <span className="text-white text-nowrap">MEET THE TEAM</span><br />
                            <span className="text-white">AT OUR </span>
                            <span className="text-orange-gradient">SOCIAL</span><br />
                            <span className="text-orange-gradient ">MEDIA </span><br />
                            <span className="text-orange-gradient">COMPANY IN </span>
                            <span className="text-orange-gradient">DUBAI</span>
                        </h2>

                        <p className="text-xl font-poppins text-gray-300 mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
                            We're a team of creatives excelling in the social media sphere. We're the full package - the guys and girls to take your Dubai social media game to the next level. And with 4.8 billion social media users worldwide, you can't afford to let your game go stale. So, get in touch today - you know you want to.
                        </p>

                        <button className="btn-orange-gradient font-poppins px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
                            LET'S GET SOCIAL
                        </button>
                    </div>
                    {/*so bro this is the image section*/} 
                    <div className="relative h-[600px] overflow-hidden animate-slideInLeft">
                        <div className="infinite-scroll-up ">
                            <div className="flex gap-3">
                                <div className="flex flex-col gap-6 ">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto "
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto   rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                                <div className="flex flex-col gap-6 -mt-[20%]">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto "
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto   rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                                <div className="flex flex-col gap-6 -mt-[40%]">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto "
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto   rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="flex flex-col gap-6 ">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto "
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto   rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                                <div className="flex flex-col gap-6 -mt-[20%]">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto "
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto   rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                                <div className="flex flex-col gap-6 -mt-[40%]">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto "
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto   rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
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
