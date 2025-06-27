import React from 'react';

const Work = () => {
  return (
    <section id="work" className=" rounded-3xl py-10 relative bg-gradient-to-b from-purple-800/70 to-purple-900/20">
      <div className="container mx-auto px-12 ">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content - Portfolio showcase */}
          <div className="animate-slideInLeft">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-purple-900 to-orange-500 rounded-2xl p-6 h-48 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-3xl mb-2">📱</div>
                    <p className="font-bold ">Social Content</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-2xl p-6 h-32 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-2xl mb-1">🎬</div>
                    <p className="font-semibold text-sm">Video Production</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-gradient-to-br from-purple-800 to-purple-600 rounded-2xl p-6 h-32 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-2xl mb-1">📸</div>
                    <p className="font-semibold text-sm">Photography</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-900 to-purple-700 rounded-2xl p-6 h-48 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-3xl mb-2">🎨</div>
                    <p className="font-bold">Brand Design</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="animate-slideInRight">
            <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
              <span className="text-white">SOCIAL MEDIA</span><br/>
              <span className="text-white">MARKETING IN</span><br/>
              <span className="text-white">UAE - </span>
              <span className="text-orange-gradient">OUR</span><br/>
              <span className="text-orange-gradient">PORTFOLIO</span>
            </h2>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed font-poppins ">
              We've worked with some amazing names, creating engaging content for their social media accounts. But don't just take our word for it; take a look through our portfolio instead and see for yourself why we're the number one social media marketing agency in Dubai.
            </p>

            <button className="btn-orange-gradient font-trajan-pro px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105">
              SEE OUR CASE STUDIES
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
