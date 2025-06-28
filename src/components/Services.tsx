
import React from 'react';
import { Camera, Users, TrendingUp, MessageSquare, Video, Heart } from 'lucide-react';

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
      description: "Complete social media management including strategy, posting, and community engagement across all platforms."
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Data-driven marketing campaigns that increase your reach and drive meaningful business results."
    },
    {
      icon: MessageSquare,
      title: "Community Building",
      description: "Build and nurture engaged communities that become loyal brand advocates and drive organic growth."
    },
    {
      icon: Video,
      title: "Video Production",
      description: "High-quality video content from concept to completion, optimized for social media platforms."
    },
    {
      icon: Heart,
      title: "Brand Strategy",
      description: "Comprehensive brand strategy development that aligns with your business goals and resonates with your audience."
    }
  ];

  return (
    <section id="services" className=" rounded-3xl py-10 relative bg-gradient-to-b from-purple-800/70 to-purple-900/20">
      <div className="container mx-auto lg:px-12 px-5">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
            <span className="text-white">OUR</span>
            <span className="text-orange-gradient"> SERVICES</span>
          </h2>
          <p className="text-2xl font-poppins text-gray-300 max-w-3xl mx-auto">
            We offer comprehensive social media solutions that transform your digital presence and drive real business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:p-0  lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br from-purple-900/20 to-purple-800/10 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 lg:p-8 hover:scale-105 transition-all duration-300 hover:bg-gradient-to-br hover:from-purple-800/30 hover:to-purple-700/20 animate-fadeInUp animate-delay-${(index + 1) * 100}`}
            >
              <div className="w-16 h-16 custom-orange-gradient rounded-2xl flex items-center justify-center mb-6">
                <service.icon size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-300 font-poppins  leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
