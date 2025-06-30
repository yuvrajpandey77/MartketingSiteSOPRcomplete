import React from 'react';

const Work = () => {
  return (
    <section id="work" className="rounded-3xl py-6 sm:py-8 lg:py-10 relative bg-gradient-to-b from-purple-800/70 to-purple-900/20">
      <div className="container mx-auto px-4 lg:p-5 sm:px-8 md:px-12 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left content - Portfolio showcase */}
          <div className="animate-slideInLeft">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-gradient-to-br from-purple-900 to-orange-500 rounded-2xl p-4 sm:p-6 h-32 sm:h-40 lg:h-48 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">📱</div>
                    <p className="font-bold text-sm sm:text-base">Social Content</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-2xl p-4 sm:p-6 h-24 sm:h-28 lg:h-32 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-xl sm:text-2xl mb-1">🎬</div>
                    <p className="font-semibold text-xs sm:text-sm">Video Production</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3 sm:space-y-4 pt-6 sm:pt-8">
                <div className="bg-gradient-to-br from-purple-800 to-purple-600 rounded-2xl p-4 sm:p-6 h-24 sm:h-28 lg:h-32 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-xl sm:text-2xl mb-1">📸</div>
                    <p className="font-semibold text-xs sm:text-sm">Photography</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-900 to-purple-700 rounded-2xl p-4 sm:p-6 h-32 sm:h-40 lg:h-48 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">🎨</div>
                    <p className="font-bold text-sm sm:text-base">Brand Design</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="animate-slideInRight">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
              <span className="text-white">SOCIAL MEDIA</span><br/>
              <span className="text-white">MARKETING IN</span><br/>
              <span className="text-white">UAE - </span>
              <span className="text-orange-gradient">OUR</span><br/>
              <span className="text-orange-gradient">PORTFOLIO</span>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 lg:mb-8 leading-relaxed font-poppins">
              We've worked with some amazing names, creating engaging content for their social media accounts. But don't just take our word for it; take a look through our portfolio instead and see for yourself why we're the number one social media marketing agency in Dubai.
            </p>

            <button className="btn-orange-gradient font-trajan-pro px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105">
              SEE OUR CASE STUDIES
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
