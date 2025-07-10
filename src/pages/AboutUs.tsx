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
import AutoMarquee from '@/components/AutoMarquee';
import { Listbox } from '@headlessui/react'

const options = [
  "Content Creation",
  "Social Media Management",
  "Digital Marketing",
  "Brand Strategy"
];

const AboutUs = () => {
    const [showTogglebar, setShowTogglebar] = useState(false);
    const [result, setResult] = useState("");
    const [selectedInquiry, setSelectedInquiry] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "4969cdc0-e988-4738-9dbe-3b2a23e1e463");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setResult("Form Submitted Successfully");
                event.target.reset();
            } else {
                console.log("Error", data);
                setResult(data.message);
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setResult("Error submitting form. Please try again.");
        }
    };

    return (
        <section id="contact" className="min-h-screen flex flex-col bg-purple-gradient overflow-x-hidden">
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

           
            <div className='animate-fadeInDown p-2 sm:p-6 md:p-8 lg:p-20 mt-16 lg:mt-4 lg:m-10 lg:mb-0 rounded-3xl animate-delay-400'>
                <PhotoTitleComponent title1='Our Team work' title2='Leads The Way' subtitle="Rooted in Lucknow's rich culture of respect, connection, and storytelling, Social Pranaam is a team of creative minds passionate about helping brands grow." img='ABoutUS.webp' ButtonTitle='Know More' />
            </div>
            <div className='animate-fadeInDown lg:-mt-48 p-0 sm:p-6 md:p-8 lg:p-28 lg:m-8 lg:mb-0 mb-16 rounded-3xl animate-delay-400 overflow-x-hidden'>
                <CrewImages />
            </div>
            <div className="auto-marquee-root max-w-none px-0 sm:-mx-4 md:-mx-6 lg:-mx-0 lg:-mt-20 pb-0 sm:pb-3 md:pb-4 lg:pb-28 overflow-x-hidden">
                <AutoMarquee />
            </div>


            <div className='animate-fadeInDown -mt-10 lg:-mt-44 p-10 sm:p-10 md:p-10 lg:p-28 lg:m-10 rounded-3xl animate-delay-400'>

                <div className="grid grid-cols-1 lg:grid-cols-2 lg:py-2 py-6 sm:py-8 md:py-10 lg:p-7 gap-6 sm:gap-8 md:gap-10 lg:gap-16 items-center">
                    {/* Left content */}
                    <div className="animate-slideInLeft pt-10 sm:pt-16 md:pt-20 lg:pt-0 lg:pl-0">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-black mb-4 sm:mb-6 md:mb-8 lg:mb-8 leading-tight">
                            <span className="silver-gradient-text">Join </span><br />
                            <span className="text-orange-gradient">Our team</span>
                        </h2>

                        <p className="text-sm sm:text-base md:text-lg lg:text-xl font-poppins text-gray-300 mb-4 sm:mb-6 md:mb-8 lg:mb-8 leading-relaxed">
                            Want to work in a crazy , open environment where creativity is prioritized and inovation is praised , submit your resume to know more.
                        </p>
                       
                    </div>

                    {/* Right content - Contact Form */}
                    <div className="animate-slideInRight  lg:p-10 lg:pt-10 lg:-mx-12 lg:pl-0">
                        <div className="bg-purple-900/60 backdrop-blur rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10">
                            <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4 md:space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                                    <div>
                                        <label className="block text-white new-text-trajan-pro font-bold mb-1 sm:mb-2 text-md uppercase tracking-wide">NAME</label>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Your Name"
                                            required
                                            className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors font-poppins"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-white new-text-trajan-pro font-bold mb-1 sm:mb-2 text-md uppercase tracking-wide">Roles available</label>
                                        {/* Headless UI Listbox for custom select */}
                                        <input type="hidden" name="inquiry_type" value={selectedInquiry} />
                                        <Listbox value={selectedInquiry} onChange={setSelectedInquiry}>
                                            <div className="relative">
                                                <Listbox.Button className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white font-poppins text-left">
                                                    {selectedInquiry || "Select an option"}
                                                </Listbox.Button>
                                                <Listbox.Options className="absolute mt-1 w-full bg-[#2D0054] rounded-lg shadow-lg z-10">
                                                    {options.map((option) => (
                                                        <Listbox.Option
                                                            key={option}
                                                            value={option}
                                                            className={({ active }) =>
                                                                `cursor-pointer select-none px-4 py-2 ${
                                                                    active ? 'custom-orange-gradient text-white' : 'text-white'
                                                                }`
                                                            }
                                                        >
                                                            {option}
                                                        </Listbox.Option>
                                                    ))}
                                                </Listbox.Options>
                                            </div>
                                        </Listbox>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                                    <div>
                                        <label className="block text-white new-text-trajan-pro font-bold mb-1 sm:mb-2 text-md uppercase tracking-wide">EMAIL</label>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Your Email"
                                            required
                                            className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors font-poppins"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-white new-text-trajan-pro font-bold mb-1 sm:mb-2 text-md uppercase tracking-wide">PHONE NUMBER</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="+971 XXXXXXXXX"
                                            className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors font-poppins"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-white new-text-trajan-pro font-bold mb-1 sm:mb-2 text-md uppercase tracking-wide">Profession</label>
                                    <input
                                        type="text"
                                        name="business_name"
                                        placeholder="Your Experience"
                                        className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors font-poppins"
                                    />
                                </div>

                                <div>
                                    <label className="block text-white new-text-trajan-pro font-bold mb-1 sm:mb-2 text-md uppercase tracking-wide">ADDITIONAL NOTES</label>
                                    <textarea
                                        name="message"
                                        rows={4}
                                        placeholder="Anything you would like to add?"
                                        required
                                        className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors resize-none font-poppins"
                                    ></textarea>
                                </div>

                                <div
                                    className="font-bold lg:block flex justify-center text-base sm:text-lg font-trajan-pro py-2 sm:py-3 px-8 sm:px-8 lg:px-0 rounded-full transition-all duration-300 hover:scale-105"
                                >
                                    <AnimatedButton text={"Submit"} />
                                </div>

                                {/* Form submission result */}
                                {result && (
                                    <div className={`text-center py-2 px-4 rounded-lg ${
                                        result === "Form Submitted Successfully" 
                                            ? "bg-green-500/20 text-green-300 border border-green-500/30" 
                                            : result === "Sending...." 
                                            ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                            : "bg-red-500/20 text-red-300 border border-red-500/30"
                                    }`}>
                                        {result}
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                    
                </div>
            </div>

            {/* Footer at the bottom, always sticks to page bottom */}
            
            <div className='pl-0 sm:pl-6 md:pl-10 lg:-mt-20 md:pl-12 lg:pl-20'>
                <Footer />
            </div>
        </section>
    );
};

export default AboutUs;
