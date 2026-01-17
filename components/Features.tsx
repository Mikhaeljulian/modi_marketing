import React from 'react';
import { SectionHeading } from './SectionHeading';
import { Brain, Lightbulb, ShieldAlert, Compass } from 'lucide-react';
import { Reveal } from './Reveal';

export const Features: React.FC = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />,
      title: "Matured Mindset",
      desc: "Pola pikir yang lebih matang dan objektif sebelum Anda menandatangani kontrak franchise atau memulai bisnis apapun."
    },
    {
      icon: <Lightbulb className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />,
      title: "Real Insights",
      desc: "Bukan teori buku. Dapatkan insight 'buka-bukaan' tentang realita dunia bisnis dan franchise yang sering disembunyikan sales."
    },
    {
      icon: <ShieldAlert className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />,
      title: "Risk Identification",
      desc: "Kami bantu identifikasi resiko, peluang, dan 'blind spot' yang mungkin tidak Anda sadari karena euforia bisnis baru."
    },
    {
      icon: <Compass className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />,
      title: "Tailored Direction",
      desc: "Arahan dan rekomendasi bisnis yang relevan dengan budget, kapasitas, dan kebutuhan personal Anda."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <Reveal>
            <SectionHeading 
            title="What You Will Get" 
            subtitle="A 60-minute session that could save you hundreds of millions in wrong decisions."
            />
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Reveal key={index} delay={index * 200} className="h-full">
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-brand-red h-full group transform hover:-translate-y-1">
                <div className="mb-6 p-4 bg-red-50 text-brand-red rounded-full inline-block group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                    {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-3 font-serif group-hover:text-brand-red transition-colors">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.desc}
                </p>
                </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};