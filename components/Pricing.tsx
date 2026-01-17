import React from 'react';
import { CheckCircle, Clock, Users, Gift, Info } from 'lucide-react';
import { Button } from './Button';
import { CONTACT_INFO, WA_LINK } from '../constants';
import { Reveal } from './Reveal';

export const Pricing: React.FC = () => {
  return (
    <section className="py-24 bg-brand-light relative overflow-hidden">
      
      {/* Background Strips */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-100 skew-x-12 transform translate-x-20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <Reveal>
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-shadow duration-500">
            
            <div className="grid md:grid-cols-5 h-full">
                
                {/* Left Column: Red Highlight */}
                <div className="md:col-span-2 bg-brand-red text-white p-10 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-full bg-black opacity-10 pattern-dots group-hover:opacity-15 transition-opacity duration-500"></div>
                    
                    <div className="relative z-10">
                        <h2 className="text-3xl font-serif font-bold mb-6">Private Advisory Session</h2>
                        <p className="text-red-100 mb-8 opacity-90">
                            Unlock the clarity you need before making your next big move.
                        </p>
                        
                        <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20 transform transition-transform duration-300 group-hover:scale-105">
                             <p className="text-xs uppercase tracking-widest text-red-200 mb-2">Investment</p>
                             <p className="text-4xl font-bold text-white">{CONTACT_INFO.price}</p>
                             <p className="text-sm text-red-100 mt-1">/ session</p>
                        </div>
                    </div>

                    <div className="relative z-10 mt-8">
                         <div className="flex items-center gap-3 text-red-100">
                             <Clock size={20} />
                             <span className="font-medium">60 Minutes</span>
                         </div>
                         <div className="flex items-center gap-3 text-red-100 mt-3">
                             <Users size={20} />
                             <span className="font-medium">1-on-1 Session</span>
                         </div>
                    </div>
                </div>

                {/* Right Column: Details & Action */}
                <div className="md:col-span-3 p-10 bg-white">
                    <div className="space-y-6 mb-10">
                        <h3 className="text-xl font-bold text-brand-dark mb-4">What's included:</h3>
                        
                        <div className="flex items-start gap-3 group">
                            <CheckCircle className="text-brand-red w-6 h-6 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-gray-600">Personalized Strategy aligned with your goals</span>
                        </div>
                        <div className="flex items-start gap-3 group">
                            <CheckCircle className="text-brand-red w-6 h-6 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-gray-600">Unbiased Business Audit & Risk Assessment</span>
                        </div>
                        <div className="flex items-start gap-3 group">
                            <CheckCircle className="text-brand-red w-6 h-6 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-gray-600">Direct recommendations (only if it fits you)</span>
                        </div>
                        
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3 animate-pulse">
                             <Gift className="text-yellow-600 w-6 h-6 flex-shrink-0 mt-0.5" />
                             <div>
                                 <p className="font-bold text-yellow-800 text-sm uppercase">Limited Offer</p>
                                 <p className="text-yellow-700 font-bold">Free for the first 3 persons</p>
                             </div>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <Button href={WA_LINK} variant="primary" fullWidth className="py-4 text-lg shadow-red-500/30 transform transition-transform hover:-translate-y-1">
                            Claim Your Slot Now
                        </Button>
                        
                        <p className="text-xs text-center text-gray-400">
                            {CONTACT_INFO.availability}
                        </p>
                    </div>
                </div>

            </div>
            </div>
        </Reveal>
      </div>
    </section>
  );
};