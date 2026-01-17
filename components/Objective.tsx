import React from 'react';
import { SectionHeading } from './SectionHeading';
import { Target, TrendingUp, AlertTriangle } from 'lucide-react';
import { Reveal } from './Reveal';

export const Objective: React.FC = () => {
  return (
    <section id="objective" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 md:order-1 relative">
             <Reveal delay={200}>
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-red/10 rounded-full z-0"></div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gray-200 rounded-full z-0"></div>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="relative z-10 rounded-2xl shadow-2xl w-full object-cover h-[500px] border-4 border-white"
                >
                  <source src="https://d1p1y5pyxk2k6i.cloudfront.net/4581f%2Fpreview%2F74604533%2Fmain_x360.mp4?response-content-disposition=inline%3Bfilename%3D%22main_x360.mp4%22%3B&response-content-type=video%2Fmp4&Expires=1768657991&Signature=RLufH4-YwvFXKUF7DXsk91BdBkV5LiWr--P4cLXnbMEYwwxpn0xe7aoQHX1tYwDn~1PaWDDgY9QAdYZ1a5eP~xg-8tyruPXxdvzWTQnLBhps0-kW3YxOuDup9uWmAFct8Bcbxbf~0cRSFupOI-X7MFxSWoTarWpzxsvscNMEBDqobGcEUvxerWD0g2A~p2z4Kf1lT~qq-tzVpTkhfFo~rJnIggHsEBAqjZhGSaRSB2bm42olswzPuBKRV0PbNThpRQ6iGK6iNxT~WI~joLVBxzHrPRZOfICiB-YAngU8qDiQDQggEzn5ztn3-g7Ree4pXVvS0zhK6AEZLzXSsyZGvQ__&Key-Pair-Id=APKAJT5WQLLEOADKLHBQ" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
             </Reveal>
          </div>

          <div className="order-1 md:order-2">
            <Reveal>
                <SectionHeading 
                title="The Core Objective" 
                subtitle="Why most new business owners fail within the first year."
                centered={false}
                />
            </Reveal>
            
            <div className="space-y-8">
              <Reveal delay={300}>
                <div className="flex gap-4 group">
                    <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-lg bg-red-100 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                        <AlertTriangle size={28} />
                    </div>
                    </div>
                    <div>
                    <h3 className="text-xl font-bold text-brand-dark mb-2">The Trap of "Trending"</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Banyak orang memilih bisnis atau franchise hanya karena "lagi hype" atau brand-nya terkenal. Ini adalah resep kegagalan jika tidak dicocokkan dengan profil risiko Anda.
                    </p>
                    </div>
                </div>
              </Reveal>

              <Reveal delay={500}>
                <div className="flex gap-4 group">
                    <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-lg bg-red-100 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                        <Target size={28} />
                    </div>
                    </div>
                    <div>
                    <h3 className="text-xl font-bold text-brand-dark mb-2">Reality-Based Decision</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Tujuan sesi ini adalah membantu Anda mengubah cara berpikir. Keputusan bisnis harus berbasis kondisi finansial, tujuan jangka panjang, dan realitas operasional Anda.
                    </p>
                    </div>
                </div>
              </Reveal>

              <Reveal delay={700}>
                <div className="flex gap-4 group">
                    <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-lg bg-red-100 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                        <TrendingUp size={28} />
                    </div>
                    </div>
                    <div>
                    <h3 className="text-xl font-bold text-brand-dark mb-2">Strategic Alignment</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Kami tidak akan menjual mimpi. Kami akan membedah blind-spot Anda agar Anda bisa memilih kendaraan bisnis yang tepat untuk sampai ke tujuan Anda.
                    </p>
                    </div>
                </div>
              </Reveal>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};