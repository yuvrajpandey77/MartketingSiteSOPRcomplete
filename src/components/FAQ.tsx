import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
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
        <div className="grid  lg:grid-cols-2 gap-6  max-w-6xl rounded-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="card-gradient rounded-2xl overflow-hidden">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value={`item-${index}`} className="border-none">
                  <AccordionTrigger className="flex items-center justify-between p-6 hover:no-underline group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 custom-orange-gradient rounded-full flex items-center justify-center text-white font-bold text-lg whitespace-nowrap flex-shrink-0 min-w-[3rem]">
                        {index + 1}
                      </div>
                      <span className="text-white font-semibold text-left text-lg">
                        {faq.question}
                      </span>
                    </div>
                    {/* Show Plus when closed, Minus when open */}
                    <Plus className="text-orange-500 transition-transform w-6 h-6 flex-shrink-0 group-data-[state=open]:hidden" />
                    <Minus className="text-orange-500 transition-transform w-6 h-6 flex-shrink-0 hidden group-data-[state=open]:block" />
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="ml-16 text-gray-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FAQ;