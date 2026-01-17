import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Reveal } from './Reveal';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white py-12 border-t border-brand-red border-t-4">
      <div className="container mx-auto px-4 text-center">
        <Reveal>
            <h4 className="text-2xl font-serif font-bold mb-4">Scale Up Advisory</h4>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Helping serious business decision-makers navigate the complexities of franchises and business investments.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400 mb-8">
            <span>{CONTACT_INFO.name}</span>
            <span>•</span>
            <span>Business Advisor</span>
            <span>•</span>
            <span>Jakarta, Indonesia</span>
            </div>
            <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Timothy Immanuel. All rights reserved.
            </p>
        </Reveal>
      </div>
    </footer>
  );
};