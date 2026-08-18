import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { faqItems } from '../data/products';
import { StoreConfig } from '../types';
import { ChannelIcon } from './ChannelIcon';

interface FAQSectionProps {
  config: StoreConfig;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ config }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-6 sm:px-12">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold uppercase tracking-widest mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-blue-600" /> Dúvidas Frequentes
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight">
            Tire todas as suas dúvidas antes de comprar
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Transparência total em garantia Anatel, envios, formas de pagamento e canais de compra.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-100 rounded-2xl overflow-hidden transition-all bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="font-['Outfit']">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA to WhatsApp if still have questions */}
        <div className="mt-10 p-6 rounded-3xl bg-blue-50/60 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xs">
          <div>
            <h4 className="text-sm font-bold text-slate-900">Ainda ficou com alguma dúvida?</h4>
            <p className="text-xs text-slate-600 mt-0.5">Nosso time de consultores oficiais está online agora no WhatsApp para te atender.</p>
          </div>
          <a
            href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent('Olá! Estava lendo o FAQ e fiquei com uma dúvida sobre os celulares Samsung.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-2 shrink-0 shadow-xs active:scale-98 transition-all"
          >
            <ChannelIcon channel="whatsapp" size={15} />
            <span>Falar com Atendente</span>
          </a>
        </div>

      </div>
    </section>
  );
};
