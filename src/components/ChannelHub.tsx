import React from 'react';
import { ArrowUpRight, ExternalLink, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { ChannelIcon } from './ChannelIcon';
import { StoreConfig } from '../types';
import { getChannels } from '../data/storeConfig';

interface ChannelHubProps {
  config: StoreConfig;
}

export const ChannelHub: React.FC<ChannelHubProps> = ({ config }) => {
  const channels = getChannels(config);

  return (
    <section id="canais" className="py-16 bg-slate-50/60 text-slate-900 relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" /> 6 Canais de Venda e Atendimento
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4 font-['Outfit']">
            Compre seu Samsung Galaxy onde você preferir
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Atendimento rápido no <strong className="text-slate-900">WhatsApp</strong>, segurança e envio Full no <strong className="text-slate-900">Mercado Livre</strong>, cupons na <strong className="text-slate-900">Shopee</strong>, novidades no <strong className="text-slate-900">Instagram</strong> e <strong className="text-slate-900">Facebook</strong>, ou formulário direto no <strong className="text-slate-900">Google Forms</strong>.
          </p>
        </div>

        {/* 6 Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {channels.map((channel) => {
            const isForms = channel.id === 'forms';
            const isWhatsApp = channel.id === 'whatsapp';
            const isMercadoLivre = channel.id === 'mercadolivre';
            const isShopee = channel.id === 'shopee';
            const isInstagram = channel.id === 'instagram';
            const isFacebook = channel.id === 'facebook';

            return (
              <div
                key={channel.id}
                id={`card-channel-${channel.id}`}
                className="group relative bg-white hover:bg-slate-50/40 border border-slate-200/80 hover:border-blue-300 rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between shadow-xl shadow-slate-100 hover:shadow-2xl hover:shadow-blue-100/60 hover:-translate-y-1"
              >
                <div>
                  {/* Card Top: Circular Brand Badge & Badge Tag */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      {isFacebook && (
                        <div className="w-12 h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                          <ChannelIcon channel="facebook" size={20} />
                        </div>
                      )}
                      {isInstagram && (
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                          <ChannelIcon channel="instagram" size={20} />
                        </div>
                      )}
                      {isWhatsApp && (
                        <div className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                          <ChannelIcon channel="whatsapp" size={22} />
                        </div>
                      )}
                      {isMercadoLivre && (
                        <div className="w-12 h-12 rounded-full bg-[#FFE600] text-slate-950 font-black text-xs flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                          ML
                        </div>
                      )}
                      {isShopee && (
                        <div className="w-12 h-12 rounded-full bg-[#EE4D2D] text-white font-bold text-xs flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                          S
                        </div>
                      )}
                      {isForms && (
                        <div className="w-12 h-12 rounded-full bg-[#673AB7] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                          <ChannelIcon channel="forms" size={18} />
                        </div>
                      )}

                      <div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors font-['Outfit']">
                          {channel.name}
                        </h3>
                        <p className="text-xs font-bold text-blue-600">
                          {channel.tagline}
                        </p>
                      </div>
                    </div>

                    {channel.badge && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                        <CheckCircle2 className="w-3 h-3 text-blue-600" />
                        {channel.badge}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {channel.description}
                  </p>
                </div>

                {/* Card Bottom: Stats & CTA Button */}
                <div className="pt-4 border-t border-slate-100 mt-2">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3 font-medium">
                    <span>{channel.followersOrSales}</span>
                    <span className="text-slate-700 font-bold">{channel.ratingText}</span>
                  </div>

                  <a
                    id={`btn-channel-${channel.id}-link`}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-xs active:scale-98 ${
                      isWhatsApp
                        ? 'bg-[#25D366] hover:bg-emerald-600 text-white'
                        : isMercadoLivre
                        ? 'bg-[#FFE600] hover:bg-amber-400 text-slate-950'
                        : isShopee
                        ? 'bg-[#EE4D2D] hover:bg-orange-600 text-white'
                        : isInstagram
                        ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-95 text-white'
                        : isForms
                        ? 'bg-[#673AB7] hover:bg-purple-700 text-white'
                        : 'bg-[#1877F2] hover:bg-blue-700 text-white'
                    }`}
                  >
                    <span>{channel.ctaText}</span>
                    {isForms ? <ArrowUpRight className="w-4 h-4" /> : <ExternalLink className="w-3.5 h-3.5" />}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Security / Trust reassurance note below cards */}
        <div className="mt-10 p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xl shadow-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Garantia e Segurança em Todos os Nossos Canais</h4>
              <p className="text-xs text-slate-500">Produtos 100% originais homologados pela Anatel, com Nota Fiscal Eletrônica e garantia de 12 meses.</p>
            </div>
          </div>
          <a
            id="btn-hub-quote"
            href={config.googleFormsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5"
          >
            <span>Preencher Formulário Oficial</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
