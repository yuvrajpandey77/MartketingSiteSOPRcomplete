import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmployeeAnimation = () => {
    const navigate = useNavigate();
    return (
        <section className="bg-gradient-to-b  from-purple-800/70 to-purple-900/20 rounded-3xl relative mx-auto overflow-hidden">  
            <div className="">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* Content Section */}
                    <div className="animate-slideInRight px-4 py-4 lg:py-0 p-2 lg:p-0 sm:px-6 lg:pl-10">
                        <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 mt-5 lg:mt-0 lg:mb-8 leading-tight">
                            <span className="text-white text-nowrap">Meet the Team</span><br />
                            <span className="text-orange-gradient"> of Social Pranaam</span>
                        </h2>

                        <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
                        We’re more than just a team — we’re a creative family bound by passion, purpose, and a shared belief in the power of digital storytelling.

Each member of our crew brings something unique to the table — whether it's strategy, design, content, or campaign execution — but what unites us is our commitment to building real connections between brands and their audiences.
                        </p>

                        <button className="btn-orange-gradient font-trajan-pro px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/contactus')}>
                        Join Our Team
                        </button>
                    </div>
                    {/*so bro this is the image section*/} 
                    <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden animate-slideInLeft px-4 sm:px-6 lg:px-0">
                        <div className="infinite-scroll-up">
                            <div className="flex gap-2 sm:gap-3">
                                <div className="flex flex-col gap-4 sm:gap-6">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[10%] sm:-mt-[15%] lg:-mt-[20%]">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[20%] sm:-mt-[30%] lg:-mt-[40%]">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                                <div className="flex flex-col gap-4 sm:gap-6">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[10%] sm:-mt-[15%] lg:-mt-[20%]">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
                                    />
                                </div>
                                <div className="flex flex-col gap-4 sm:gap-6 -mt-[20%] sm:-mt-[30%] lg:-mt-[40%]">
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] rounded-3xl h-auto"
                                    />
                                    <img
                                        src="/Photos-uploads/testingimage.jpeg"
                                        alt="Social Media Agency in Dubai"
                                        className="w-[100%] h-auto rounded-3xl"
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
