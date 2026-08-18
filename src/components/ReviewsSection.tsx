import React from 'react';
import { Star, CheckCircle2, MessageSquare, ThumbsUp, Heart } from 'lucide-react';
import { customerTestimonials } from '../data/products';
import { ChannelIcon } from './ChannelIcon';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="avaliacoes" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold uppercase tracking-widest mb-2">
            <Star className="w-3.5 h-3.5 fill-blue-600 text-blue-600" /> +4.200 Clientes Satisfeitos
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight">
            Quem compra recomenda nossa loja
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Confira avaliações reais de clientes que compraram via WhatsApp, Mercado Livre, Shopee e Forms.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {customerTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/80 flex flex-col justify-between hover:shadow-2xl hover:shadow-blue-100/50 transition-all"
            >
              <div>
                {/* Rating stars & Channel badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-50 text-slate-700 border border-slate-100 capitalize">
                    <ChannelIcon channel={t.channelUsed} size={11} />
                    {t.channelUsed}
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs text-slate-600 leading-relaxed italic mb-4">
                  "{t.comment}"
                </p>
              </div>

              {/* Author info */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-slate-900">{t.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" title="Compra Verificada" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 block">{t.product} • {t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating summary bar */}
        <div className="mt-10 p-6 rounded-3xl bg-slate-50/70 border border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-3xl font-black text-slate-900 font-['Outfit']">4.9 / 5.0</div>
            <div className="text-xs text-slate-600">
              <div className="flex items-center text-amber-400 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-slate-500 font-medium">Mais de 99.4% de avaliações 5 estrelas</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
            <span className="flex items-center gap-1.5"><ThumbsUp className="w-4 h-4 text-blue-600" /> Embalagem Lacrada</span>
            <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-blue-600" /> Nota Fiscal Inclusa</span>
          </div>
        </div>

      </div>
    </section>
  );
};
