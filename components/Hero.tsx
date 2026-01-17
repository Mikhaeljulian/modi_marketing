import React from 'react';
import { Button } from './Button';
import { WA_LINK } from '../constants';
import { Reveal } from './Reveal';
import { CheckCircle, Users, Clock } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center bg-gradient-to-br from-white via-white to-gray-50 overflow-hidden pt-28 pb-12 md:py-0">
      
      {/* Dynamic Background Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 mix-blend-multiply filter animate-blob pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-100/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 mix-blend-multiply filter animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gray-100 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 mix-blend-multiply filter animate-blob animation-delay-4000 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10 h-full">
        <div className="flex flex-col md:flex-row items-center justify-between h-full gap-12 md:gap-8">
            
            {/* Left Content: Typography & CTA */}
            <div className="w-full md:w-1/2 text-center md:text-left z-20">
                <Reveal>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 mb-8 shadow-sm mx-auto md:mx-0 hover:scale-105 transition-transform duration-300">
                        <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
                        </span>
                        <span className="text-xs font-bold tracking-widest text-brand-red uppercase">Advisory Session</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-brand-dark leading-[1.1] mb-6 tracking-tight">
                        Scale Up Your <br />
                        <span className="relative inline-block text-brand-red">
                             Business Mindset
                             <svg className="absolute w-full h-3 -bottom-1 left-0 text-red-200 -z-10 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                             </svg>
                        </span>
                    </h1>
                    
                    <h2 className="text-xl md:text-2xl text-brand-dark/80 font-medium mb-6">
                        Before You Decide.
                    </h2>
                    
                    <p className="text-base md:text-lg text-gray-500 font-light mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
                        Don't build your future on trends. Get a tailored strategic roadmap aligned with your reality in a private 1-on-1 session.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-10">
                        <Button href={WA_LINK} variant="primary" className="shadow-xl shadow-red-900/10 px-8 py-4 text-lg w-full sm:w-auto transform hover:-translate-y-1 transition-transform">
                            Book Private Session
                        </Button>
                    </div>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-3 text-sm text-gray-500 border-t border-gray-100 pt-6 max-w-lg mx-auto md:mx-0">
                        <div className="flex items-center gap-2 group cursor-default">
                             <Users size={18} className="text-brand-red group-hover:scale-110 transition-transform duration-300" />
                             <span className="font-medium group-hover:text-brand-dark transition-colors">1-on-1 Focus</span>
                        </div>
                        <div className="flex items-center gap-2 group cursor-default">
                             <Clock size={18} className="text-brand-red group-hover:scale-110 transition-transform duration-300" />
                             <span className="font-medium group-hover:text-brand-dark transition-colors">60 Mins Deep Dive</span>
                        </div>
                         <div className="flex items-center gap-2 group cursor-default">
                             <CheckCircle size={18} className="text-brand-red group-hover:scale-110 transition-transform duration-300" />
                             <span className="font-medium group-hover:text-brand-dark transition-colors">Unbiased Strategy</span>
                        </div>
                    </div>
                </Reveal>
            </div>

            {/* Right Content: Image & Visuals */}
            <div className="w-full md:w-1/2 relative flex justify-center md:justify-end mt-4 md:mt-0">
                <Reveal delay={200} className="w-full flex justify-center md:justify-end">
                    <div className="relative w-[320px] md:w-[500px] h-[400px] md:h-[600px] flex items-end justify-center group">
                        
                        {/* Elegant Backdrop Circle */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[45%] w-[300px] h-[300px] md:w-[480px] md:h-[480px] bg-gradient-to-b from-gray-100 to-white rounded-full border border-gray-100 shadow-2xl z-0 group-hover:scale-[1.02] transition-transform duration-700 ease-out"></div>
                        
                        {/* Secondary Ring */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[45%] w-[280px] h-[280px] md:w-[440px] md:h-[440px] border border-brand-red/10 rounded-full z-0 group-hover:border-brand-red/20 transition-colors duration-700"></div>

                        {/* Main Image */}
                        <img 
                            src="https://i.ibb.co.com/RpWV5y6h/hf-20260117-073437-53d2f322-9fd1-4a12-ae46-a9d8c5360a27.png"
                            alt="Timothy Immanuel" 
                            className="relative z-10 w-full h-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.01]"
                        />

                        {/* Floating Glass Card - Name */}
                        <div className="absolute bottom-8 -left-4 md:-left-12 z-20 bg-white/80 backdrop-blur-xl p-4 pr-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/60 animate-bounce-slow flex items-center gap-4 hover:scale-105 transition-transform duration-300 cursor-default">
                             <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-red to-red-700 flex items-center justify-center text-white font-bold font-serif text-xl shadow-lg">
                                 TI
                             </div>
                             <div>
                                 <p className="text-sm font-bold text-brand-dark">Timothy Immanuel</p>
                                 <p className="text-xs text-brand-red font-semibold tracking-wider uppercase">Business Advisor</p>
                             </div>
                        </div>

                         {/* Floating Glass Card - Experience */}
                         <div className="hidden md:flex absolute top-20 -right-8 z-20 bg-brand-dark/95 backdrop-blur-xl p-3 px-5 rounded-xl shadow-2xl items-center gap-3 transform rotate-3 hover:rotate-0 hover:scale-110 transition-all duration-300 cursor-default">
                             <div>
                                 <p className="text-xs text-gray-400 uppercase tracking-wider">Expertise</p>
                                 <p className="text-sm font-bold text-white">Business Scaling</p>
                             </div>
                        </div>
                    </div>
                </Reveal>
            </div>

        </div>
      </div>
    </div>
  );
};