import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';

const AboutVideo = () => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [containerNode, setContainerNode] = useState<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Use a callback ref to always get the latest node
  const videoContainerRef = useCallback((node: HTMLDivElement | null) => {
    setContainerNode(node);
  }, []);

  useEffect(() => {
    setMounted(true);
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

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  if (!mounted) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 relative max-w-7xl mx-auto">
      <div className="p-8 sm:p-8 md:p-12 lg:p-16" >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Video Section */}
          <div className="relative animate-slideInLeft flex ">
            <div
              className="rounded-3xl overflow-hidden relative hover:scale-105 transition-transform duration-500 w-[310px] h-[315px]  sm:w-[400px] sm:h-[400px] lg:w-[525px] lg:h-[530px]"
              ref={videoContainerRef}
            >
              <video
                ref={videoRef}
                className="w-full h-full object-cover rounded-3xl shadow-3xl transition-transform duration-500"
                // poster="/Photos-uploads/posterVideo.webp"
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
                <source src="/Video-uploads/1videoanimation.webm" type="video/webm" />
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

          {/* Content Section */}
          <div className="animate-slideInRight">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight">
              <span className="silver-gradient-text">What We Do</span><br/>
              <span className="text-orange-gradient"> At Social Pranaam</span><br/>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl font-poppins text-gray-300 mb-6 lg:mb-8 leading-relaxed animate-fadeInUp animate-delay-200">
            Rooted in Lucknow's rich culture of respect, connection, and storytelling, Social Pranaam is a team of creative minds passionate about helping brands grow. We believe every brand has a story worth telling — and we're here to bring it to life digitally, creatively, and authentically.
            </p>

            <div  className=" font-trajan-pro px-0 sm:px-8 lg:px-0 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 animate-fadeInUp animate-delay-300" onClick={() => navigate('/whatwedo')}>
            <AnimatedButton  text={"Know More"}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutVideo;
