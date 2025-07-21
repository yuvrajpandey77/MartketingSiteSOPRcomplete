import React, { useState, useEffect } from 'react';

const EnvelopeAnimation: React.FC = () => {
  const [animationStep, setAnimationStep] = useState<'idle' | 'opening' | 'cardEmerging' | 'cardFlipping' | 'complete'>('idle');

  // Auto-start animation on component mount
  useEffect(() => {
    const startTimer = setTimeout(() => {
      setAnimationStep('opening');
    }, 150); // Small delay before starting

    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (animationStep === 'opening') {
      const timer = setTimeout(() => setAnimationStep('cardEmerging'), 900);
      return () => clearTimeout(timer);
    } else if (animationStep === 'cardEmerging') {
      const timer = setTimeout(() => setAnimationStep('cardFlipping'), 1000);
      return () => clearTimeout(timer);
    } else if (animationStep === 'cardFlipping') {
      const timer = setTimeout(() => setAnimationStep('complete'), 500);
      return () => clearTimeout(timer);
    }
  }, [animationStep]);

  return (
    <div className="  flex items-center justify-center">
      <div className="relative scale-[1.3]">
        {/* Envelope Container */}
        <div 
          className="relative w-[320px] h-[225px] sm:w-[455px] sm:h-[325px]"
          style={{ perspective: '1000px' }}
        >
          {/* Left Triangle */}
          <div className="absolute left-0 top-0 w-1/2 h-full z-[9]"
            style={{
              clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
              background: 'linear-gradient(to right,rgb(255, 255, 255),rgb(203, 201, 193))'
            }}
          />
          {/* Right Triangle */}
          <div className="absolute right-0 top-0 w-1/2 h-full z-[9]"
            style={{
              clipPath: 'polygon(100% 0, 100% 100%, 0 50%)',
              background: 'linear-gradient(to left,rgb(255, 255, 255),rgb(203, 201, 193))'
            }}
          />
          {/* Bottom Triangle */}
          <div className="absolute bottom-0 left-0 w-full h-1/2 z-[9]"
            style={{
              clipPath: 'polygon(0 100%, 50% -10%, 100% 100%)',
              background: 'linear-gradient(to top,rgb(255, 255, 255),rgb(203, 201, 193))'
            }}
          />
          {/* Envelope Base */}
          <div className="absolute inset-0 bg-white  shadow-2xl border border-gray-200">
            {/* Envelope Back */}
            <div className="absolute inset-0 bg-white "></div>
            
            {/* Envelope Sides */}
            <div className="absolute inset-0">
              {/* Left side shadow */}
              <div className="absolute left-0 top-0 w-4 h-full bg-white "></div>
              {/* Right side shadow */}
              <div className="absolute right-0 top-0 w-4 h-full bg-white "></div>
              {/* Bottom shadow */}
              <div className="absolute bottom-0 left-0 w-full h-4 bg-white "></div>
            </div>
          </div>

          {/* Envelope Flap */}
          <div 
            className={`absolute top-0 left-0 w-full h-36 bg-white origin-top transition-all duration-1000  shadow-lg ${
              animationStep !== 'idle' ? 'animate-envelope-open' : ''
            }`}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background: '#f7ecd7',
              transform: animationStep !== 'idle' ? 'rotateX(180deg)' : 'rotateX(0deg)',
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Flap inner shadow */}
            <div className="absolute inset-0 bg-[#CBC9C1] opacity-90"></div>
          </div>

          {/* Card Inside Envelope - Positioned to stay half inside */}
          <div 
            className={`absolute top-5 left-4 w-[90%] h-[80%] transition-all duration-700 ease-out rounded-2xl overflow-hidden ${
              animationStep === 'cardEmerging' ? 'translate-y-0 opacity-100' : 
              animationStep === 'cardFlipping' || animationStep === 'complete' ? 'translate-y-0 opacity-100' : 
              'translate-y-full opacity-0'
            }`}
            style={{ 
              transformStyle: 'preserve-3d',
              perspective: '1000px',
              transform: animationStep === 'cardEmerging' || animationStep === 'cardFlipping' || animationStep === 'complete' 
                ? 'translateY(-100px) rotateY(0deg) rotateX(-8deg) rotateZ(5deg)' 
                : 'translateY(100px) rotateY(0deg) rotateX(-8deg) rotateZ(5deg)'
            }}
          >
            {/* Card Front (Coming Soon) - Shows first */}
            <div 
              className={`absolute inset-0 w-full h-full ${
                animationStep === 'cardFlipping' || animationStep === 'complete' ? 'opacity-0' : 'opacity-100'
              }`}
              style={{ 
                backfaceVisibility: 'hidden',
                transform: animationStep === 'cardFlipping' || animationStep === 'complete' ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                transition: 'transform 0.5s ease-in-out, opacity 0.5s ease-in-out'
              }}
            >
              <img src="/Photos-uploads/card front.png" alt="Card Front" className="w-full h-full object-cover rounded-2xl" />
            </div>

            {/* Card Back (Social Pranaam Logo) - Shows after flip */}
            <div 
              className={`absolute inset-0 w-full h-full ${
                animationStep === 'cardFlipping' || animationStep === 'complete' ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ 
                backfaceVisibility: 'hidden',
                transform: animationStep === 'cardFlipping' || animationStep === 'complete' ? 'rotateY(0deg)' : 'rotateY(180deg)',
                transition: 'transform 0.5s ease-in-out, opacity 0.5s ease-in-out'
              }}
            >
              <img src="/Photos-uploads/card back.png" alt="Card Back" className="w-full h-full object-cover rounded-2xl" />
            </div>
          </div>

          {/* Subtle glow effect */}
          {(animationStep === 'cardFlipping' || animationStep === 'complete') && (
            <div className="absolute inset-0 rounded-lg pointer-events-none" 
                 style={{ 
                   background: 'radial-gradient(circle at center, hsl(271, 81%, 56%, 0.1) 0%, transparent 70%)',
                   filter: 'blur(20px)'
                 }}></div>
          )}
        </div>

      </div>
    </div>
  );
};

export default EnvelopeAnimation;