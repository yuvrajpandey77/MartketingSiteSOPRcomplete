import React, { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate } from 'react-router-dom';
import '../index.css'
import AnimatedButton from "./ui/AnimatedButton";
import { Play, PlayCircle, Volume2, VolumeX } from 'lucide-react';
const Hero = () => {
  // const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [containerNode, setContainerNode] = useState<HTMLDivElement | null>(null);

  // Use a callback ref to always get the latest node
  const videoContainerRef = useCallback((node: HTMLDivElement | null) => {
    setContainerNode(node);
  }, []);

  // useEffect(() => {
  //   setMounted(true);
  // }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!containerNode) return;
    const handleVisibility = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        console.log('IntersectionObserver fired', entry.isIntersecting, entry);
        if (!entry.isIntersecting) {
          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.muted = true;
            setIsMuted(true);
            setIsPlaying(false);
          }
        }
      });
    };
    const observer = new window.IntersectionObserver(handleVisibility, { threshold: 0 });
    observer.observe(containerNode);
    return () => observer.disconnect();
  }, [containerNode]);


  // if (!mounted) return null;

  return (
    <section id="home" className=" hero-bg  rounded-3xl p-4 lg:p-0  flex items-center max-w-7xl mx-auto justify-center relative overflow-hidden   ">

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative">
          {/* Left content*/}

          <div className="text-left animate-slideInLeft  relative">

            <h1 className="text-4xl sm:text-4xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight   relative">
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
            <div className="relative  m-auto lg:left-3 flex w-[310px] h-[315px]  sm:w-[400px] sm:h-[400px] lg:w-[525px] lg:h-[530px]" ref={videoContainerRef}>
              <video
                ref={videoRef}
                className="w-full h-full object-cover rounded-3xl shadow-3xl transition-transform duration-500"
                poster="/Photos-uploads/videoSectionImage.webp"
                loop
                muted={isMuted}
                playsInline
                autoPlay
                onClick={() => {
                  if (isPlaying) {
                    videoRef.current?.pause();
                  }
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              >
                <source src="/Video-uploads/VideoAnimation.webm" type="video/webm" />
                Your browser does not support the video tag.
              </video>
              {/* Play button overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <button onClick={() => {
                    videoRef.current?.play();
                  }}
                    aria-label="Play video"
                    className="w-16 sm:w-18 lg:w-20 h-16 sm:h-18 lg:h-20 bg-white backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray-200 transition-all duration-300 hover:scale-110">
                    <Play size={24} className="sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-orange-500 ml-1" />
                  </button>
                </div>
              )}
              {/* Mute/Unmute button overlay */}
              {isPlaying && (
                <button
                  className="absolute bottom-4 right-4 bt-whiterounded-full p-2 focus:outline-none"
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
    </section>
  );
};

export default Hero;
