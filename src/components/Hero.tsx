import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import '../index.css'
import AnimatedButton from "./ui/AnimatedButton";
import { Play, PlayCircle, Volume2, VolumeX } from 'lucide-react';

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="home" className=" hero-bg  rounded-3xl p-4 lg:p-0  flex items-center max-w-7xl mx-auto justify-center relative overflow-hidden   ">

      <div className="container mx-auto px-4 sm:px-6   relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative">
          {/* Left content with animated SVG cloud */}
          <div className="text-left animate-slideInLeft relative">
            {/* Animated SVG Cloud as background */}
            {/* <div className="absolute inset-0 -z-10  pointer-events-none animate-cloud-float">
              <svg className="w-full h-full" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="cloudGlow">
                    <feGaussianBlur stdDeviation="10" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {/* Abstract cinema-inspired wave vector */}
            {/* <path
                  opacity="0.2"
                  d="M20,100 Q100,10 200,100 T380,120 Q500,190 600,100"
                  stroke="white"
                  strokeWidth="8"
                  fill="none"
                  filter="url(#cloudGlow)"
                />
                {/* Optional: Add more lines for a filmstrip effect */}
            {/* <path
                  opacity="0.15"
                  d="M60,120 Q140,40 240,120 T420,120 Q540,170 560,120"
                  stroke="white"
                  strokeWidth="4"
                  fill="none"
                  filter="url(#cloudGlow)"
                />
              </svg>
            </div>  */}
            <h1 className="text-4xl sm:text-4xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight  relative">
              <span className="block text-transparent   bg-clip-text silver-gradient-text font-black">Building Bonds</span>
              <span className="block  lg:mt-2  text-orange-gradient  whitespace-nowrap font-black ">Digitally!</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl ml-0 sm:ml-1 font-poppins text-gray-300 mb-6 lg:mb-8 max-w-lg animate-fadeInUp animate-delay-200 relative">
              At Social Pranaam, we help brands grow by connecting with the right audience — authentically, creatively, and consistently.</p>

            <span className=" font-trajan-pro px-0 lg:px-1 sm:px-8 py-0 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300 relative" onClick={() => navigate('/contactus')}>
              <AnimatedButton text={"Let's Build Together"} />
            </span>
          </div>

          {/* Right content - Video with custom play, mute/unmute, and loop */}
          <div className="flex  animate-slideInRight ">
            <div className="relative  m-auto lg:left-3 flex w-[310px] h-[315px]  sm:w-[400px] sm:h-[400px] lg:w-[525px] lg:h-[530px]">
              <video
                ref={videoRef}
                className="w-full h-full object-cover rounded-3xl shadow-3xl transition-transform duration-500"

                loop
                muted={isMuted}
                playsInline
                onClick={() => {
                  if (isPlaying) {
                    videoRef.current?.pause();
                  }
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              >
                <source src="/Photos-uploads/Marketingvideo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* Play button overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <button onClick={() => {
                    videoRef.current?.play();
                  }}
                    aria-label="Play video"
                    className="w-16 sm:w-18 lg:w-20 h-16 sm:h-18 lg:h-20 bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                    <Play size={24} className="sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-orange-500 ml-1" />
                  </button>
                </div>
              )}
              {/* Mute/Unmute button overlay */}
              {isPlaying && (
                <button
                  className="absolute bottom-4 right-4 bg-black/60 rounded-full p-2 focus:outline-none"
                  onClick={() => {
                    setIsMuted((prev) => {
                      const newMuted = !prev;
                      if (videoRef.current) videoRef.current.muted = newMuted;
                      return newMuted;
                    });
                  }}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted ? (
                    <VolumeX size={32} className="text-white" />
                  ) : (
                    <Volume2 size={32} className="text-white" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes cloud-float {
          0%, 100% { 
            transform: translate(-80px, 0) rotate(0deg) scale(1.5); 
          }
          25% { 
            transform: translate(-100px, -90px) rotate(5deg) scale(1.5); 
          }
          50% { 
            transform: translate(-90px, 0px) rotate(0deg) scale(1.5); 
          }
          75% { 
            transform: translate(-100px, -80px) rotate(90deg) scale(1.5); 
          }
        }
        .animate-cloud-float {
          animation: cloud-float 15s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
