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
import BlogsTitleComponent from '@/components/BlogsTitleComponent';
import BlogsOverview from '@/components/BlogsOverview';

const Blogs = () => {
    const [showTogglebar, setShowTogglebar] = useState(false);

    return (
        <section id="Blogs" className="min-h-screen flex flex-col bg-purple-gradient">
            <Header />
            <div>
                {/* Toggle Button - Visible on all screens except mobile */}
                <div className="sm:flex fixed top-3 sm:top-4 md:top-2 lg:top-4 lg:left-0 right-3 sm:right-9 lg:right-0 z-[999] lg:h-full sm:h-full w-[14%] sm:w-[7%] md:w-[6%] lg:w-[7%] bg-[#1e0b31] flex-col justify-between items-center py-2 sm:py-4 md:py-4 lg:py-6">
                    {/* Top: Button */}
                    <button
                        className="rounded-xl hover:bg-grey transition-colors flex items-center justify-center"
                        onClick={() => setShowTogglebar(true)}
                        aria-label="Open menu"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-8 sm:size-10">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12H12m-8.25 5.25h16.5" />
                        </svg>
                    </button>
                    {/* Bottom: Social Icons */}
                    <div className="hidden sm:flex flex-col items-center gap-1 sm:gap-0 mb-2">
                        <a href="#" className="w-7 sm:w-10 md:w-10 lg:w-12 h-7 sm:h-10 md:h-10 lg:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors mb-1 sm:mb-2">
                            <Facebook size={16} className="sm:w-4 sm:h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 text-orange-600" />
                        </a>
                        <a href="#" className="w-7 sm:w-10 md:w-10 lg:w-12 h-7 sm:h-10 md:h-10 lg:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors mb-1 sm:mb-2">
                            <Linkedin size={16} className="sm:w-4 sm:h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 text-orange-600" />
                        </a>
                        <a href="#" className="w-7 sm:w-10 md:w-10 lg:w-12 h-7 sm:h-10 md:h-10 lg:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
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
            <div className='mx-2 my-28 sm:mx-6 sm:my-12 lg:m-40 p-8 sm:p-6'>
                <div className='mb-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black'>
                    <h1>This is </h1>
                    <h1 className='text-orange-gradient'>worth a read</h1>
                </div>
                <div className='animate-fadeInDown p-2 sm:p-4 md:p-8 lg:p-0 lg:pt-0 lg:pb-0 custom-orange-gradient rounded-2xl lg:rounded-3xl animate-delay-400'>
                    <BlogsTitleComponent titleColor='white'  title1='Building Cross-' title2='  Generational ' title3='Marketing Strategies to ' title4='Appeal to Both Boomers and Gen Z' subtitle=" Businesses these days face the challenge of connecting with diverse consumer segments, particularly when aiming to bridge the gap between... " img='blogssection.webp' ButtonTitle='Read More' />
                </div>
                <div >
                    <BlogsOverview/>
                </div>
            </div>

            {/* Footer at the bottom, always sticks to page bottom */}
            <div className='pl-0 lg:-mt-80 sm:pl-10 md:pl-12 lg:pl-20'>
                <Footer />
            </div>
        </section>
    );
};

export default Blogs;
