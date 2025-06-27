import React from 'react';
import Header from './Header';
import Footer from './Footer';

const ContactForm = () => {
  return (
    <section id="contact" className="min-h-screen flex flex-col bg-purple-gradient">
      
      <div className="flex p-20 ">
      <Header/>
        <div className="container mx-auto px-20 mt-5  ">
          <div className="grid lg:grid-cols-2 py-2 gap-16 items-center">
            {/* Left content */}
            <div className="animate-slideInLeft">
              <h2 className="text-6xl lg:text-6xl font-black mb-8 leading-tight">
                <span className="text-white">GET</span><br />
                <span className="text-orange-gradient">IN TOUCH</span>
              </h2>

              <p className="text-xl font-poppins text-gray-300 mb-8 leading-relaxed">
                Want to learn more about how our social media skills can transform your business?
                Or maybe you're interested in finding out more about social media advertising? Or
                perhaps you're just bored and fancy a chat? Whatever your reasons, we'd love to
                hear from you. Get in touch today using any of the options below:
              </p>

              <div className="space-y-6 text-white font-poppins">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-lg">1207/1208 Mazaya BB2</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-lg">hello@socialpranaam.ae</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-lg">+971 4 442 6518</span>
                </div>
              </div>
            </div>

            {/* Right content - Contact Form */}
            <div className="animate-slideInRight">
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-10">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-bold mb-2 text-sm uppercase tracking-wide">NAME</label>
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-white font-bold mb-2 text-sm uppercase tracking-wide">INQUIRING ABOUT</label>
                      <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-white focus:outline-none transition-colors">
                        <option value="">Content Creation</option>
                        <option value="">Social Media Management</option>
                        <option value="">Digital Marketing</option>
                        <option value="">Brand Strategy</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-bold mb-2 text-sm uppercase tracking-wide">EMAIL</label>
                      <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-white font-bold mb-2 text-sm uppercase tracking-wide">PHONE NUMBER</label>
                      <input
                        type="tel"
                        placeholder="+971 XXXXXXXXX"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-bold mb-2 text-sm uppercase tracking-wide">BUSINESS NAME</label>
                    <input
                      type="text"
                      placeholder="Your Business"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-bold mb-2 text-sm uppercase tracking-wide">ADDITIONAL NOTES</label>
                    <textarea
                      rows={4}
                      placeholder="Anything you would like to add?"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:border-white focus:outline-none transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-orange-gradient font-bold text-lg font-trajan-pro py-4 px-8 rounded-full transition-all duration-300 hover:scale-105"
                  >
                    SUBMIT
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer at the bottom, always sticks to page bottom */}
      <Footer />
    </section>
  );
};

export default ContactForm;
