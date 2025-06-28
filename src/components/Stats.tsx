
import React from 'react';

const Stats = () => {
  const stats = [
    {
      number: "10+",
      label: "Years in Dubai"
    },
    {
      number: "1.5M+",
      label: "Impressions"
    },
    {
      number: "100+",
      label: "Clients"
    },
    {
      number: "95%",
      label: "Retention rate"
    }
  ];

  return (
    <section className=" p-8 lg:p-0 relative rounded-3xl font-poppins max-w-6xl mx-auto">
      <div className="">
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-10 btn-orange-gradient animate-scaleIn">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center ">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`text-white animate-slideInLeft animate-delay-${(index + 1) * 100}`}
              >
                <div className="text-3xl lg:text-5xl font-black mb-2 hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-lg lg:text-xl font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
