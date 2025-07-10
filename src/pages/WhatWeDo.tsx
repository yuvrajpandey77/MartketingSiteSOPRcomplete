import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Togglebar from '../components/togglebar';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import AnimatedButton from '../components/ui/AnimatedButton';
import PortFolioAnimation from '../components/PortFolioAnimation';
import CrewAboutus from '../components/ui/CrewAboutus';
import EmployeeAnimation from '../components/EmployeeAnimation';
import EmployeeAnimation2 from '../components/CrewImages';
import AboutUs2 from '../components/PhotoTitleComponent';
import CrewImages from '../components/CrewImages';
import PhotoTitleComponent from '../components/PhotoTitleComponent';
import PhotoTitleComponent2 from '@/components/PhotoTitleComponent2';
import TitleCardComponent from '@/components/TitleCardComponent';

const WhatWeDo = () => {
    const [showTogglebar, setShowTogglebar] = useState(false);

    return (
        <section id="contact" className="min-h-screen flex flex-col bg-purple-gradient overflow-hidden">
            <Header />
            <div>
                {/* Toggle Button - Visible on all screens except mobile */}
                <div className="sm:flex fixed top-3 sm:top-4 md:top-2 lg:top-4 lg:left-0 right-9 lg:right-0 z-[999] lg:h-full sm:h-full w-[10%] sm:w-[7%] md:w-[6%] lg:w-[7%] bg-[#1e0b31] flex-col justify-between items-center py-3 sm:py-4 md:py-4 lg:py-6">
                    {/* Top: Button */}
                    <button
                        className="rounded-xl hover:bg-grey transition-colors flex items-center justify-center"
                        onClick={() => setShowTogglebar(true)}
                        aria-label="Open menu"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-10">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12H12m-8.25 5.25h16.5" />
                        </svg>
                    </button>
                    {/* Bottom: Social Icons */}
                    <div className="hidden sm:flex flex-col items-center gap-1 sm:gap-0 mb-2">
                        <a href="#" className="w-8 sm:w-10 md:w-10 lg:w-12 h-8 sm:h-10 md:h-10 lg:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors mb-1 sm:mb-2">
                            <Facebook size={16} className="sm:w-4 sm:h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 text-orange-600" />
                        </a>
                        <a href="#" className="w-8 sm:w-10 md:w-10 lg:w-12 h-8 sm:h-10 md:h-10 lg:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors mb-1 sm:mb-2">
                            <Linkedin size={16} className="sm:w-4 sm:h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 text-orange-600" />
                        </a>
                        <a href="#" className="w-8 sm:w-10 md:w-10 lg:w-12 h-8 sm:h-10 md:h-10 lg:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                            <Instagram size={16} className="sm:w-4 sm:h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 text-orange-600" />
                        </a>
                    </div>
                </div>
                {/* Overlay */}
                {showTogglebar && (
                    <div className="fixed inset-0 z-[999]">
                        {/* Optional: click outside to close */}
                        <div className="absolute inset-0  z-40" onClick={() => setShowTogglebar(false)} />
                        <div className="absolute top-0 left-0 w-[100%] sm:w-[80%] md:w-[80%] lg:w-[80%] xl:w-[80%] h-full bg-gradient-to-b from-purple-600/20 to-purple-900 shadow-2xl overflow-hidden z-[999]">
                            {/* Close button */}
                            <button
                                className="absolute top-7 lg:w-10 sm:w-10  sm:top-4 md:top-6 lg:top-10 right-10 sm:left-4 md:left-6 lg:left-9 z-[999] p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                                onClick={() => setShowTogglebar(false)}
                                aria-label="Close menu"
                            >
                                <svg width="18" height="18" className="sm:w-5 sm:h-5 md:w-6 md:h-6 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                            <div className='flex h-[100%]'>
                                <Togglebar />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className='animate-fadeInDown bg-[#3b0764] lg:pt-28 animate-delay-400'>
                {/* Responsive padding for mobile/tablet */}
                <div className="px-2 pt-20 lg:pt-0 sm:px-4 md:px-8 lg:px-0">
                    <PhotoTitleComponent2 title1='Content' title2='Creation' subtitle=" TikTok-tastic video of your team getting into the latest social media trend. The important thing is it gets results – builds your brand, drives action, and makes your customers feel closer to your than ever. It's time-consuming and tough " img='ContentCreation.webp' ButtonTitle='See More' />
                </div>
            </div>
            <div className='animate-fadeInDown bg-[#3b0764] mt-4 sm:mt-6 lg:-mt-8 animate-delay-400'>
                <div className="px-2 sm:px-4 md:px-8 lg:px-0">
                    <TitleCardComponent title1='SOCIAL MEDIA ' title2='MANAGEMENT' subtitle="Rooted in Lucknow's rich culture of respect, connection, and storytelling, Social Pranaam is a team of creative minds passionate about helping brands grow." img='socialmedia.web' ButtonTitle='See More' />
                </div>
            </div>
            <div className='animate-fadeInDown mt-4 sm:mt-6 lg:-mt-8     rounded-2xl lg:rounded-3xl animate-delay-400'>
                <div className="px-2 sm:px-4 md:px-8 lg:px-0">
                    <PhotoTitleComponent title1='SOCIAL MEDIA ' title2='ADVERTISING' subtitle="Rooted in Lucknow's rich culture of respect, connection, and storytelling, Social Pranaam is a team of creative minds passionate about helping brands grow." img='socialmedia.webp' ButtonTitle='See More' />
                </div>
            </div>
            <div className='animate-fadeInDown mt-4 sm:mt-6 lg:-mt-8   rounded-2xl lg:rounded-3xl animate-delay-400'>
                <div className="px-2 sm:px-4 md:px-8 lg:px-0">
                    <PhotoTitleComponent title1='Digital ' title2='Ad Strategy' subtitle="Rooted in Lucknow's rich culture of respect, connection, and storytelling, Social Pranaam is a team of creative minds passionate about helping brands grow." img='Graphicdesign.webp' ButtonTitle='See More' />
                </div>
            </div>
            <div className='animate-fadeInDown bg-[#3b0764] lg:mb-20 animate-delay-400'>
                <div className="px-2 sm:px-4 md:px-8 lg:px-0">
                    <PhotoTitleComponent2 title1='Website & ' title2='Software Development' subtitle=" TikTok-tastic video of your team getting into the latest social media trend. The important thing is it gets results – builds your brand, drives action, and makes your customers feel closer to your than ever. It's time-consuming and tough " img='SoftwareDevelopment.webp' ButtonTitle='See More' />
                </div>
            </div>
            <div className='animate-fadeInDown mt-8 sm:mt-10 lg:-mt-20  lg:mb-24   rounded-2xl lg:rounded-3xl animate-delay-400'>
                <div className="px-2 sm:px-4 md:px-8 a lg:px-0">
                    <PhotoTitleComponent title1='App' title2='Development' subtitle="Rooted in Lucknow's rich culture of respect, connection, and storytelling, Social Pranaam is a team of creative minds passionate about helping brands grow." img='AppDevelopment.webp' ButtonTitle='See More' />
                </div>
            </div>

            {/* Footer at the bottom, always sticks to page bottom */}
            <div className='pl-0 lg:-mt-20 sm:pl-10 md:pl-12 lg:pl-20'>
                <Footer />
            </div>
        </section>
    );
};

export default WhatWeDo;
