import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import Togglebar from './togglebar';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import AnimatedButton from './ui/AnimatedButton';
import { Listbox } from '@headlessui/react'

const options = [
  "Content Creation",
  "Social Media Management",
  "Digital Marketing",
  "Brand Strategy"
];

const ContactForm = () => {
  const [showTogglebar, setShowTogglebar] = useState(false);
  const [result, setResult] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "64d43134-a5e1-4038-90e4-5dad1a925901");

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
    <section id="contact" className="min-h-screen flex flex-col bg-purple-gradient">
      <Header/>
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
      <div className="flex p-0 sm:p-8 md:p-12 lg:p-20 ">
        <div className="container mx-auto px-10 sm:px-8 md:px-12 lg:px-20 mt-0  lg:mt-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:py-2 py-8 lg:p-8 gap-8 lg:gap-16 items-center">
            {/* Left content */}
            <div className="animate-slideInLeft pt-20  lg:pt-0 lg:pl-0">
              <h2 className="text-3xl sm:text-4xl md:text-5xl  lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
                <span className="silver-gradient-text">Get</span><br />
                <span className="text-orange-gradient">In Touch</span>
              </h2>

              <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed">
                Want to learn more about how our social media skills can transform your business?
                Or maybe you're interested in finding out more about social media advertising? Or
                perhaps you're just bored and fancy a chat? Whatever your reasons, we'd love to
                hear from you. Get in touch today using any of the options below:
              </p>

              <div className="space-y-4 sm:space-y-6 text-white font-poppins">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-base sm:text-lg">1207/1208 Mazaya BB2</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-base sm:text-lg">hello@socialpranaam.ae</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-base sm:text-lg">+971 4 442 6518</span>
                </div>
              </div>
            </div>

            {/* Right content - Contact Form */}
            <div className="animate-slideInRight lg:p-10 lg:pt-10  lg:-mx-12 lg:pl-0">
              <div className=" bg-purple-900/60  backdrop-blur rounded-3xl p-6 sm:p-8 lg:p-10">
                <form onSubmit={onSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-white new-text-trajan-pro font-bold mb-2 text-md uppercase tracking-wide">NAME</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                        className="w-full px-3 font-poppins sm:px-4 py-2 sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-white new-text-trajan-pro font-bold mb-2 text-md uppercase tracking-wide">INQUIRING ABOUT</label>
                      {/* Headless UI Listbox for custom select */}
                      <input type="hidden" name="inquiry_type" value={selectedInquiry} />
                      <Listbox value={selectedInquiry} onChange={setSelectedInquiry}>
                        <div className="relative">
                          <Listbox.Button className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white font-poppins text-left">
                            {selectedInquiry || "Select an option "}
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-white new-text-trajan-pro font-bold mb-2 text-md uppercase tracking-wide">EMAIL</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                        className="w-full px-3 sm:px-4 py-2 font-poppins sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-white new-text-trajan-pro font-bold mb-2 text-md uppercase tracking-wide">PHONE NUMBER</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+971 XXXXXXXXX"
                        className="w-full px-3 sm:px-4 py-2 font-poppins sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white new-text-trajan-pro font-bold mb-2 text-md uppercase tracking-wide">BUSINESS NAME</label>
                    <input
                      type="text"
                      name="business_name"
                      placeholder="Your Business"
                      className="w-full px-3 sm:px-4 py-2 font-poppins   sm:py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white new-text-trajan-pro font-bold mb-2 text-md uppercase tracking-wide">ADDITIONAL NOTES</label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Anything you would like to add?"
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 font-poppins bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors resize-none"
                    ></textarea>
                  </div>

                  <div
                    className=" font-bold lg:block flex justify-center text-base sm:text-lg font-trajan-pro py-3 sm:py-4 px-14 sm:px-8 lg:px-0 rounded-full transition-all duration-300 hover:scale-105"
                  >
                    <AnimatedButton text={"Submit"}/>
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
      </div>
      {/* Footer at the bottom, always sticks to page bottom */}
      <div className='pl-0 lg:-mt-20 sm:pl-10 md:pl-12 lg:pl-20'>
        <Footer />
      </div>
    </section>
  );
};

export default ContactForm;
