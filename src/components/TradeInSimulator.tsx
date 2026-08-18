import React, { useState } from 'react';
import { RotateCcw, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { StoreConfig } from '../types';
import { ChannelIcon } from './ChannelIcon';

interface TradeInSimulatorProps {
  config: StoreConfig;
}

interface TradeInSample {
  brand: string;
  model: string;
  estimatedDiscount: number;
}

const tradeInSamples: TradeInSample[] = [
  { brand: 'Samsung', model: 'Galaxy S23 Ultra', estimatedDiscount: 3400 },
  { brand: 'Samsung', model: 'Galaxy S23 / S23+', estimatedDiscount: 2200 },
  { brand: 'Samsung', model: 'Galaxy S22 Ultra', estimatedDiscount: 2400 },
  { brand: 'Samsung', model: 'Galaxy S21 FE', estimatedDiscount: 1200 },
  { brand: 'Samsung', model: 'Galaxy A54 5G', estimatedDiscount: 950 },
  { brand: 'Apple', model: 'iPhone 13 / 14', estimatedDiscount: 2600 },
  { brand: 'Apple', model: 'iPhone 11 / 12', estimatedDiscount: 1500 },
  { brand: 'Xiaomi', model: 'Redmi Note 12 / 13 Pro', estimatedDiscount: 800 },
];

export const TradeInSimulator: React.FC<TradeInSimulatorProps> = ({ config }) => {
  const [selectedSampleIndex, setSelectedSampleIndex] = useState(0);
  const [customModel, setCustomModel] = useState('');
  const [targetPhone] = useState('Galaxy S24 Ultra 5G (R$ 5.849)');

  const selectedSample = tradeInSamples[selectedSampleIndex];

  const getWhatsAppTradeInLink = () => {
    const modelToTrade = customModel || `${selectedSample.brand} ${selectedSample.model}`;
    const text = `Olá! Gostaria de fazer a Troca Smart Samsung. Tenho um ${modelToTrade} e quero abater na compra do ${targetPhone}. Qual o valor exato da avaliação?`;
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="troca-smart" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-tr from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
                <RotateCcw className="w-3.5 h-3.5" /> Programa Troca Smart Oficial
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                Dê seu celular usado e saia de Samsung Galaxy novo
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Avaliamos seu smartphone atual na hora com a melhor cotação do mercado. Você usa o valor como desconto imediato e paga apenas a diferença em até 12x ou no PIX.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-slate-200 bg-slate-800/80 p-3 rounded-xl border border-slate-700/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Aceitamos Samsung, Apple e Xiaomi</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200 bg-slate-800/80 p-3 rounded-xl border border-slate-700/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Avaliação online sem complicação</span>
                </div>
              </div>
            </div>

            {/* Right Simulator Card */}
            <div className="lg:col-span-6 bg-slate-800/90 rounded-2xl p-6 border border-slate-700 backdrop-blur-md">
              <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2 font-['Outfit']">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Simulador Rápido de Troca
              </h3>

              <div className="space-y-4">
                {/* Select Quick Sample Model */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Selecione o modelo do seu celular atual:
                  </label>
                  <select
                    value={selectedSampleIndex}
                    onChange={(e) => setSelectedSampleIndex(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:ring-2 focus:ring-blue-500 focus:outline-hidden cursor-pointer"
                  >
                    {tradeInSamples.map((sample, idx) => (
                      <option key={idx} value={idx}>
                        {sample.brand} {sample.model}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Or Type Custom */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Ou digite outro modelo:
                  </label>
                  <input
                    type="text"
                    value={customModel}
                    onChange={(e) => setCustomModel(e.target.value)}
                    placeholder="Ex: Galaxy Note 20, iPhone 12 Pro..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-medium text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>

                {/* Estimated Value Display Box */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-blue-900/60 to-indigo-900/60 border border-blue-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-blue-200 block font-medium">Desconto estimado no seu usado:</span>
                    <div className="text-2xl font-black text-white font-['Outfit']">
                      Até R$ {selectedSample.estimatedDiscount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-lg">
                    Abate Imediato
                  </span>
                </div>

                {/* CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <a
                    id="btn-tradein-whatsapp"
                    href={getWhatsAppTradeInLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-98"
                  >
                    <ChannelIcon channel="whatsapp" size={15} />
                    <span>Avaliar pelo WhatsApp</span>
                  </a>

                  <a
                    id="btn-tradein-forms"
                    href={config.googleFormsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Preencher Forms</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
