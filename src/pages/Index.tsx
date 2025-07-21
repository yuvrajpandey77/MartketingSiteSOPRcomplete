import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import AboutVideo from '../components/AboutVideo';
import FAQ from '../components/FAQ';
import Services from '../components/Services';
import Work from '../components/Work';
import Blogs from '../components/Blogs';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import { Sheet, SheetTrigger, SheetContent } from "../components/ui/sheet";
import AutoMarquee from '@/components/AutoMarquee';
import Togglebar from '@/components/togglebar';
import EmployeeAnimation from '@/components/EmployeeAnimation';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import PortFolioAnimation from '@/components/PortFolioAnimation';
import EnvelopeAnimation from '@/components/EnvelopAnimation';

const Index = () => {
  const [showTogglebar, setShowTogglebar] = useState(false);
  // const [showEnvelope, setShowEnvelope] = useState(true);
  // const [envelopeExit, setEnvelopeExit] = useState(false);

  // const handleEnvelopeClose = () => {
  //   setEnvelopeExit(true);
  //   setTimeout(() => setShowEnvelope(false), 500); // match animation duration
  // };

  return (
    <div className="overflow-x-hidden ">
      {/* Toggle Button - Visible on all screens except mobile */}
      <div className=" sm:flex fixed top-3 sm:top-4 md:top-2 lg:top-4 xl:top-4 lg:left-0 xl:left-0  right-9 lg:right-0 xl:right-0 z-[999] lg:h-full xl:h-full   w-[10%] sm:w-[7%] md:w-[6%] lg:w-[7%] xl:w-[7%] bg-[#1e0b31] flex-col justify-between items-center py-3 sm:py-4 md:py-4 lg:py-6 xl:py-6">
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
        <div className="hidden sm:hidden lg:flex xl:flex flex-col items-center gap-1 sm:gap-0 mb-2">
          <a href="#" className="w-8 sm:w-10 md:w-10 lg:w-12 xl:w-12 h-8 sm:h-10 md:h-10 lg:h-12 xl:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors mb-1 sm:mb-2">
            <Facebook size={16} className="sm:w-4 sm:h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-5 xl:h-5 text-orange-600" />
          </a>
          <a href="#" className="w-8 sm:w-10 md:w-10 lg:w-12 xl:w-12 h-8 sm:h-10 md:h-10 lg:h-12 xl:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors mb-1 sm:mb-2">
            <Linkedin size={16} className="sm:w-4 sm:h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-5 xl:h-5 text-orange-600" />
          </a>
          <a href="#" className="w-8 sm:w-10 md:w-10 lg:w-12 xl:w-12 h-8 sm:h-10 md:h-10 lg:h-12 xl:h-12 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
            <Instagram size={16} className="sm:w-4 sm:h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-5 xl:h-5 text-orange-600" />
          </a>
        </div>
      </div>
      {/* Overlay */}
      {showTogglebar && (
        <div className="fixed inset-0 z-[999]">
          {/* Optional: click outside to close */}
          <div className="absolute inset-0   z-40" onClick={() => setShowTogglebar(false)} />
          <div className="absolute top-0 left-0 w-[100%] sm:w-[80%] md:w-[80%] lg:w-[80%] xl:w-[80%] h-full  bg-gradient-to-b from-purple-600/20 to-purple-900 shadow-2xl overflow-hidden z-[999]">
            {/* Close button */}
            <button
              className="absolute top-7 lg:w-10 xl:w-10 sm:w-10  sm:top-4 md:top-6 lg:top-10 xl:top-10 right-10 sm:left-4 md:left-6 lg:left-9 xl:left-9 z-[999] p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
              onClick={() => setShowTogglebar(false)}
              aria-label="Close menu"
            >
              <svg width="18" height="18" className="sm:w-5 sm:h-5 md:w-6 md:h-6 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className='flex  h-[100%]'>
              <Togglebar />
            </div>
          </div>
        </div>
      )}

      {/* Envelope Overlay */}
      {/* {showEnvelope && (
        <div
          className={`fixed inset-0 z-[9999] flex items-center pt-44  justify-center bg-black/60 transition-all duration-500 ${envelopeExit ? 'opacity-0 scale-890' : 'opacity-100 scale-100'}`}
          onClick={handleEnvelopeClose}
        >
          <div
            className={`transition-all duration-500 ${envelopeExit ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}
            style={{
              width: '70vw',
              height: '70vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <EnvelopeAnimation />
          </div>
        </div>
      )} */}

      {/* Main site content */}
      <div className={/* showEnvelope ? 'pointer-events-none blur-sm select-none' : '' */''}>
        <div className="min-h-screen  pl-2 sm:pl-10 md:pl-12 lg:pl-12 xl:pl-12 pr-2 sm:pr-4 md:pr-6 lg:pr-12 xl:pr-12 bg-gradient-to-b from-purple-600/20 to-purple-900">
          {/* Toggle Bar Button and Overlay */}
          <div className='pb-8 sm:pb-10 sm:mt-10 lg:-mt-0 xl:-mt-0 md:pb-12 lg:pb-16 xl:pb-16'>
            <Header />
          </div>
          <main className="pt-12 lg:pt-0 xl:pt-0 sm:px-3 md:px-4 lg:px-8 xl:px-8 relative">
           
            <div className="animate-fadeInUp flex content-center  mt-10 sm:mt-10 lg:mt-24   rounded-3xl mb-16 sm:mb-20 lg:mb-28 ">
              <Hero />
            </div>
            <div className="animate-fadeInUp mb-0 -mt-8 sm:mb-8 lg:-mt-20 xl:-mt-20 lg:mt-0 xl:mt-0 lg:mb-0 xl:mb-0 lg:mb-4 xl:mb-4 animate-delay-400">
              <Stats />
            </div>
            <div className="animate-fadeInUp mb-8 -mt-2 sm:mb-0 lg:-mt-0 xl:-mt-0 animate-delay-300">
              <AboutVideo />
            </div>
            <div className="auto-marquee-root w-screen -mt-10 max-w-none -mx-2 sm:-mx-4 md:-mx-6 lg:-mx-20 xl:-mx-20">
              <AutoMarquee />
            </div>
            <div className='animate-fedeInDown p-8 pt-10 mb-6 lg:pt-0 sm:p-6 md:p-8 lg:p-20 xl:p-20 lg:m-6 lg:rounded-3xl animate-delay-400'>
              <EmployeeAnimation />
            </div>
            <div className="animate-fadeInUp lg:-mt-20 lg:flex justify-center xl:-mt-20 p-0 sm:p-6 md:p-8 lg:p-20 xl:p-20 lg:m-6  animate-delay-400">
              <Services />
            </div>
            <div className='animate-fedeInDown p-8  pt-14  lg:-mt-20 xl:-mt-20 md:p-8 lg:p-20 xl:p-20 lg:m-6 rounded-3xl animate-delay-400'>
              <PortFolioAnimation />

            </div>
            {/* <div className="animate-fadeInUp animate-delay-500">
            <About />
          </div> */}
            {/* <div className="animate-fadeInUp lg:-mt-20 p-8 sm:p-6 md:p-8 lg:p-20 lg:m-6 animate-delay-600">
            <Work />
          </div> */}
            <div className="animate-fadeInUp lg:-mt-20 -mt-10  p-0 flex justify-center lg:pt-5   sm:p-6 md:p-8 lg:p-16   animate-delay-700">
              <Blogs />
            </div>
            <div className="auto-marquee-root w-screen max-w-none lg:-mt-28 -mt-16 -mx-2 sm:-mx-4 md:-mx-6 lg:-mx-20 xl:-mx-20 pb-2 sm:pb-3 md:pb-4 lg:pb-5 xl:pb-5">
              <AutoMarquee />
            </div>
            <div className="animate-fadeInUp pb-4 sm:pb-6 md:pb-8 lg:pb-10 xl:pb-10 animate-delay-800">
              <FAQ />
            </div>
            {/* <div className="animate-fadeInUp animate-delay-900">
            <ContactForm />
          </div> */}
          </main>
        </div>
        <div className='pl-0 sm:pl-10 md:pl-12 lg:pl-20 xl:pl-20'>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Index;
