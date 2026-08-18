import React from 'react';
import { Sparkles, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { ChannelIcon } from './ChannelIcon';
import { StoreConfig } from '../types';

interface HeroBannerProps {
  config: StoreConfig;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ config }) => {
  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappDefaultMessage)}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/40 text-slate-900 pt-10 pb-16 lg:pt-16 lg:pb-20 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines, Specs, & Pitch */}
          <div className="lg:col-span-7 space-y-6">
            {/* Exclusive Offer Pill */}
            <div className="inline-block px-3.5 py-1 bg-blue-50 text-blue-700 text-xs font-bold tracking-widest uppercase rounded-full border border-blue-100">
              Oferta Exclusiva 2025
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-slate-900 font-['Outfit']">
              Galaxy S24 Ultra <br />
              <span className="text-blue-600">IA Generativa</span>
            </h1>

            {/* Subhead Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
              Experimente o poder da inteligência artificial no seu bolso. Câmera de 200MP com zoom 100x, corpo em titânio e performance incomparável com Garantia Nacional Anatel de 1 ano.
            </p>

            {/* Spec Blocks */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <div className="w-20 h-20 bg-slate-100/90 rounded-2xl flex flex-col items-center justify-center border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Ram</span>
                <span className="font-extrabold text-slate-900 text-base">12GB</span>
              </div>
              <div className="w-20 h-20 bg-slate-100/90 rounded-2xl flex flex-col items-center justify-center border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tela</span>
                <span className="font-extrabold text-slate-900 text-base">6.8" QHD+</span>
              </div>
              <div className="w-20 h-20 bg-slate-100/90 rounded-2xl flex flex-col items-center justify-center border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Câmera</span>
                <span className="font-extrabold text-slate-900 text-base">200MP</span>
              </div>
              <div className="w-20 h-20 bg-slate-100/90 rounded-2xl flex flex-col items-center justify-center border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Rede</span>
                <span className="font-extrabold text-slate-900 text-base">5G eSIM</span>
              </div>
            </div>

            {/* Bottom mini assurances */}
            <div className="pt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1 text-slate-700">
                <ShieldCheck className="w-4 h-4 text-blue-600" /> 100% Original Anatel
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-700">
                <Truck className="w-4 h-4 text-emerald-600" /> Envio Expresso em 24h
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-700">
                <CreditCard className="w-4 h-4 text-purple-600" /> Até 12x Sem Juros
              </span>
            </div>
          </div>

          {/* Right Column: 6-Channel Direct Purchase Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-blue-100/90 border border-slate-100 p-7 sm:p-8 flex flex-col">
              <h2 className="text-xl font-bold mb-6 text-slate-800 text-center font-['Outfit']">
                Adquira o seu agora
              </h2>

              {/* 6 Channel Buttons Grid (2 Columns) */}
              <div className="grid grid-cols-2 gap-3.5">
                {/* Facebook */}
                <a
                  id="hero-card-fb"
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl border border-slate-200 hover:border-blue-300 hover:bg-slate-50/80 transition-all group active:scale-98 shadow-2xs"
                >
                  <div className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center mb-2 text-white shadow-xs group-hover:scale-110 transition-transform">
                    <ChannelIcon channel="facebook" size={18} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide group-hover:text-blue-600">
                    Facebook
                  </span>
                </a>

                {/* Instagram */}
                <a
                  id="hero-card-insta"
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl border border-slate-200 hover:border-pink-300 hover:bg-slate-50/80 transition-all group active:scale-98 shadow-2xs"
                >
                  <div className="w-10 h-10 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-full flex items-center justify-center mb-2 text-white shadow-xs group-hover:scale-110 transition-transform">
                    <ChannelIcon channel="instagram" size={18} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide group-hover:text-pink-600">
                    Instagram
                  </span>
                </a>

                {/* WhatsApp */}
                <a
                  id="hero-card-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:bg-slate-50/80 transition-all group active:scale-98 shadow-2xs"
                >
                  <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center mb-2 text-white shadow-xs group-hover:scale-110 transition-transform">
                    <ChannelIcon channel="whatsapp" size={20} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide group-hover:text-emerald-600">
                    WhatsApp
                  </span>
                </a>

                {/* Mercado Livre */}
                <a
                  id="hero-card-ml"
                  href={config.mercadoLivreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl border border-slate-200 hover:border-amber-300 hover:bg-slate-50/80 transition-all group active:scale-98 shadow-2xs"
                >
                  <div className="w-10 h-10 bg-[#FFE600] rounded-full flex items-center justify-center mb-2 text-slate-950 font-black text-xs shadow-xs group-hover:scale-110 transition-transform">
                    ML
                  </div>
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide group-hover:text-amber-600">
                    M. Livre
                  </span>
                </a>

                {/* Shopee */}
                <a
                  id="hero-card-shopee"
                  href={config.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl border border-slate-200 hover:border-orange-300 hover:bg-slate-50/80 transition-all group active:scale-98 shadow-2xs"
                >
                  <div className="w-10 h-10 bg-[#EE4D2D] rounded-full flex items-center justify-center mb-2 text-white font-black text-xs shadow-xs group-hover:scale-110 transition-transform">
                    S
                  </div>
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide group-hover:text-orange-600">
                    Shopee
                  </span>
                </a>

                {/* Forms */}
                <a
                  id="hero-card-forms"
                  href={config.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:bg-slate-50/80 transition-all group active:scale-98 shadow-2xs"
                >
                  <div className="w-10 h-10 bg-[#673AB7] rounded-full flex items-center justify-center mb-2 text-white shadow-xs group-hover:scale-110 transition-transform">
                    <ChannelIcon channel="forms" size={17} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide group-hover:text-indigo-600">
                    Forms
                  </span>
                </a>
              </div>

              {/* Bottom Price & Stock Box */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-slate-400 text-xs uppercase font-bold tracking-wider">
                    Preço Especial PIX
                  </span>
                  <span className="text-2xl font-black text-slate-900 font-['Outfit']">
                    R$ 5.849,10
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">ou 12x de R$ 541,58</span>
                </div>
                <div className="text-right">
                  <span className="block text-[11px] text-emerald-600 font-bold uppercase tracking-wider">
                    ● Em estoque
                  </span>
                  <span className="text-slate-400 text-xs font-medium">Envio imediato</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
