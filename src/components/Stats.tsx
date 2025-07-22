
import React from 'react';
import CountUp from '@/components/CountUp';
import { useInView } from "framer-motion";
const Stats = () => {
  const stats = [
    {
      number: "7+",
      label: "Years Of Experience"
    },
    {
      number: "1M+",
      label: "Impressions"
    },
    {
      number: "100+",
      label: "Projects"
    },
    {
      number: "95%",
      label: "Retention Rate"
    }
  ];

  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  return (
    <section ref={ref} className=" p-8 lg:p-0 relative rounded-3xl font-poppins max-w-6xl mx-auto">
      <div className="">
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-10 btn-orange-gradient animate-scaleIn">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center ">
            {stats.map((stat, index) => {
              // Extract numeric part and suffix
              const match = stat.number.match(/([\d,.]+)(.*)/);
              const num = match ? match[1].replace(/,/g, '') : stat.number;
              const suffix = match ? match[2] : '';
              return (
                <div 
                  key={index} 
                  className={`text-white animate-slideInLeft animate-delay-${(index + 1) * 100}`}
                >
                  <div className="text-3xl lg:text-5xl font-black mb-2 hover:scale-110 transition-transform duration-300 flex items-baseline justify-center">
                    <CountUp
                      from={0}
                      to={Number(num)}
                      separator="," 
                      direction="up"
                      duration={1}
                      className="count-up-text"
                      onStart={undefined}
                      onEnd={undefined}
                      startWhen={isInView}
                    />
                    <span className="ml-1">{suffix}</span>
                  </div>
                  <div className="text-lg lg:text-xl font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
