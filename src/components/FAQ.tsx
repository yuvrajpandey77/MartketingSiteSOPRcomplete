import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      question: "Which social media platform is the best?",
      answer: "The best platform depends on your target audience and business goals. Instagram and TikTok are great for visual content, LinkedIn for B2B, and Facebook for broad reach. We analyze your specific needs to recommend the optimal platform mix."
    },
    {
      question: "Is social media marketing Dubai worth it?",
      answer: "Absolutely! Dubai's digital landscape is thriving with high social media engagement rates. With our local expertise and proven track record, we help businesses achieve significant ROI through strategic social media marketing."
    },
    {
      question: "How much is social media management in Dubai?",
      answer: "Our pricing varies based on your specific needs, platforms, and content requirements. We offer customized packages starting from competitive rates. Contact us for a personalized quote based on your business goals."
    },
    {
      question: "How hands-on will I need to be?",
      answer: "As hands-on or hands-off as you prefer! We can handle everything from strategy to content creation and posting, or work collaboratively with your team. We adapt to your preferred level of involvement."
    },
    {
      question: "What happens when the next social media platform appears?",
      answer: "We stay ahead of trends and emerging platforms. Our team continuously monitors the digital landscape to ensure your brand is always at the forefront of new opportunities, adapting strategies as platforms evolve."
    },
    {
      question: "Do you really love social media that much?",
      answer: "Yes, we absolutely do! Our passion for social media drives everything we do. We live and breathe digital trends, creative content, and helping brands connect with their audiences in meaningful ways."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-10 relative rounded-3xl ">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-6">
            <span className="silver-gradient-text inline-block p-2">Insights </span><br />
            <span className="  text-orange-gradient">That Matter</span>
          </h2>
        </div>
        {/* FAQ Grid */}
        <div className="max-w-6xl mx-auto">
          {/* Mobile: Single column, each card followed by its answer if open */}
          <div className="block lg:hidden">
            {faqs.map((faq, index) => (
              <React.Fragment key={index}>
                <div
                  className={`card-gradient rounded-2xl overflow-hidden border-none mb-4 cursor-pointer transition-shadow overflow-hidden`}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <div className="flex items-center justify-between p-6 hover:no-underline group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 custom-orange-gradient rounded-full flex items-center justify-center text-white font-bold text-lg whitespace-nowrap flex-shrink-0 min-w-[3rem]">
                        {index + 1}
                      </div>
                      <span className="text-white font-semibold text-left text-lg">
                        {faq.question}
                      </span>
                    </div>
                    {openIndex === index ? (
                      <Minus className="text-orange-500 transition-transform w-6 h-6 flex-shrink-0" />
                    ) : (
                      <Plus className="text-orange-500 transition-transform w-6 h-6 flex-shrink-0" />
                    )}
                  </div>
                </div>
                {openIndex === index && (
                  <div className="rounded-2xl p-8 w-full shadow-lg bg-transparent flex items-center mb-4">
                    <div className="text-gray-300 leading-relaxed font-poppins">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          {/* Desktop: Two columns, paired logic */}
          <div className="hidden lg:block">
            {Array.from({ length: Math.ceil(faqs.length / 2) }).map((_, rowIdx) => {
              const leftIdx = rowIdx * 2;
              const rightIdx = leftIdx + 1;
              return (
                <React.Fragment key={rowIdx}>
                  {/* Row of two FAQ cards */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left card */}
                    {faqs[leftIdx] && (
                      <div
                        className={`card-gradient rounded-2xl overflow-hidden border-none mb-4 cursor-pointer transition-shadow overflow-hidden`}
                        onClick={() => setOpenIndex(openIndex === leftIdx ? null : leftIdx)}
                      >
                        <div className="flex items-center justify-between p-6 hover:no-underline group">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 custom-orange-gradient rounded-full flex items-center justify-center text-white font-bold text-lg whitespace-nowrap flex-shrink-0 min-w-[3rem]">
                              {leftIdx + 1}
                            </div>
                            <span className="text-white font-semibold text-left text-lg">
                              {faqs[leftIdx].question}
                            </span>
                          </div>
                          {openIndex === leftIdx ? (
                            <Minus className="text-orange-500 transition-transform w-6 h-6 flex-shrink-0" />
                          ) : (
                            <Plus className="text-orange-500 transition-transform w-6 h-6 flex-shrink-0" />
                          )}
                        </div>
                      </div>
                    )}
                    {/* Right card */}
                    {faqs[rightIdx] && (
                      <div
                        className={`card-gradient rounded-2xl overflow-hidden border-none mb-4 cursor-pointer transition-shadow overflow-hidden`}
                        onClick={() => setOpenIndex(openIndex === rightIdx ? null : rightIdx)}
                      >
                        <div className="flex items-center justify-between p-6 hover:no-underline group">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 custom-orange-gradient rounded-full flex items-center justify-center text-white font-bold text-lg whitespace-nowrap flex-shrink-0 min-w-[3rem]">
                              {rightIdx + 1}
                            </div>
                            <span className="text-white font-semibold text-left text-lg">
                              {faqs[rightIdx].question}
                            </span>
                          </div>
                          {openIndex === rightIdx ? (
                            <Minus className="text-orange-500 transition-transform w-6 h-6 flex-shrink-0" />
                          ) : (
                            <Plus className="text-orange-500 transition-transform w-6 h-6 flex-shrink-0" />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  {/* Row for the answer, if either card is open */}
                  {(openIndex === leftIdx || openIndex === rightIdx) && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Left answer cell */}
                      {openIndex === leftIdx ? (
                        <div className="rounded-2xl p-8 w-full shadow-lg bg-transparent flex items-center mb-4">
                          <div className="text-gray-300 leading-relaxed font-poppins">
                            {faqs[leftIdx].answer}
                          </div>
                        </div>
                      ) : (
                        <div />
                      )}
                      {/* Right answer cell */}
                      {openIndex === rightIdx ? (
                        <div className="rounded-2xl p-8 w-full shadow-lg bg-transparent flex items-center mb-4">
                          <div className="text-gray-300 leading-relaxed font-poppins">
                            {faqs[rightIdx].answer}
                          </div>
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
export default FAQ;