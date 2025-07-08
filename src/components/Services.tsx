import React from 'react';
import { Camera, Users, TrendingUp, MessageSquare, Video, Heart, AppWindow, AppWindowMac, Code, GitCommitVerticalIcon, BoxIcon } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Camera,
      title: "Content Creation",
      description: "Professional photography and visual content that captures your brand's essence and engages your audience."
    },
    {
      icon: Users,
      title: "Social Media Management",
      description: "Complete social media management including strategy, posting,  across all platforms."
    },
    {
      icon: TrendingUp,
      title: "Digital Ad Strategy",
      description: "Data-driven digital advertising campaigns that maximize your reach and deliver measurable results."
    },
    {
      icon: AppWindow,
      title: "Website & Software Development",
      description: "Custom website and software solutions tailored to your business needs for a seamless digital experience."
    },
    {
      icon: Code,
      title: "App Development",
      description: "End-to-end mobile app development to bring your ideas to life and engage your audience on the go."
    },
    {
      icon: BoxIcon,
      title: "E-Commerce Solution",
      description: "Robust e-commerce platforms designed to grow your online business and enhance customer experience."
    },
  ];

  return (
    <section id="services" className=" flex justify-center items-center mx-auto   py-0 -ml-2 -mr-2 lg:-ml-0 lg:-mr-0    lg:rounded-3xl relative bg-gradient-to-b max-w-6xl from-purple-800/70 to-purple-900/20">
      <div className="container mx-auto lg:px-16 lg:p-5  px-0">
        <div className="text-center mb-16 p-10 animate-fadeInUp">
          <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
            <span className="silver-gradient-text">Our </span>
            <span className="text-orange-gradient">Services</span>
          </h2>
          <p className="lg:text-xl text-lg font-poppins text-gray-300 max-w-3xl mx-auto">
            We offer solutions that blend creativity, technology, and strategy to help your brand grow, connect, and thrive in today's digital age.
          </p>
        </div>

        <div className="grid pl-4 hide-scrollbar -mt-20 grid-flow-col auto-cols-[100%] sm:auto-cols-[60%] md:auto-cols-[40%] gap-4 overflow-x-auto lg:grid-cols-3 lg:grid-flow-row lg:auto-cols-auto lg:gap-8 p-12 lg:p-0">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br w-[96%] h-62 lg:h-full lg:w-80  from-purple-900/20 to-purple-800/10 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-5 mx-4 lg:mx-0 lg:p-8 hover:scale-105 transition-all duration-300 hover:bg-gradient-to-br hover:from-purple-800/30 hover:to-purple-700/20 animate-fadeInUp animate-delay-${(index + 1) * 100}`}
            >
              <div className="lg:w-16 lg:h-16 h-12 w-12 custom-orange-gradient rounded-2xl flex items-center justify-center mb-6">
                <service.icon size={32} className="text-white" />
              </div>
              <h3 className="lg:text-2xl text-xl  font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-300 font-poppins lg:text-md text-md leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
