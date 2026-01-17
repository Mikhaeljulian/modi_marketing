import React, { useState } from 'react';
import { SectionHeading } from './SectionHeading';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { Reveal } from './Reveal';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Who is this session really for?",
      answer: "This session is designed for serious decision-makers who are planning to start a business or buy a franchise but want to validate their mindset and strategy first. It's for those who want to avoid costly mistakes driven by hype."
    },
    {
      question: "Do I need to have a specific business idea?",
      answer: "Not at all. In fact, coming with an open mind is often better. We help you assess your current reality (finances, time, goals) and identify what kind of business vehicle actually fits your life, rather than forcing a trending business on you."
    },
    {
      question: "Is this just a sales pitch for a franchise?",
      answer: "No. The core objective is advisory. We dissect your readiness and potential blind spots. I will only recommend specific brands or strategies if they align 100% with your needs. If the best path for you is to not start yet, I will tell you that."
    },
    {
      question: "Why is it free for the first 3 people?",
      answer: "I limit my private advisory slots to ensure high-quality interaction. The free slots are for early movers who are decisive. Once those are filled, the standard rate applies to ensure the time investment is mutual."
    },
    {
      question: "Can I bring a business partner?",
      answer: "Absolutely. If you plan to run the business with a partner or spouse, it is highly recommended they attend so you are both aligned on the risks and objectives from day one."
    },
    {
      question: "Is the session online or offline?",
      answer: "For efficiency and flexibility, sessions are primarily conducted online via Zoom or Google Meet. This allows us to focus strictly on the strategy without logistical distractions."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <Reveal>
            <SectionHeading 
            title="Have Questions?" 
            subtitle="Common questions about the advisory session."
            />
        </Reveal>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Reveal key={index} delay={index * 100}>
                <div 
                className={`bg-white rounded-lg overflow-hidden border transition-all duration-300 ${openIndex === index ? 'border-brand-red shadow-lg ring-1 ring-brand-red' : 'border-gray-200 hover:border-brand-red/50'}`}
                >
                <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                    <div className="flex items-center gap-4">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 ${openIndex === index ? 'text-brand-red' : 'text-gray-400'}`} />
                    <span className={`font-semibold text-lg ${openIndex === index ? 'text-brand-red' : 'text-brand-dark'}`}>
                        {faq.question}
                    </span>
                    </div>
                    {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-brand-red" />
                    ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                </button>
                
                <div 
                    className={`transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                    <div className="px-6 pb-6 pt-0 pl-16 text-gray-600 leading-relaxed border-t border-gray-100">
                    {faq.answer}
                    </div>
                </div>
                </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};