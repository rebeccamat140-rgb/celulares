import React from 'react';
import { ShieldCheck, Truck, Lock, ArrowUpRight, Settings2 } from 'lucide-react';
import { StoreConfig } from '../types';
import { ChannelIcon } from './ChannelIcon';
import { getChannels } from '../data/storeConfig';

interface FooterProps {
  config: StoreConfig;
  onOpenConfigModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  config,
  onOpenConfigModal,
}) => {
  const channels = getChannels(config);

  return (
    <footer className="bg-white text-slate-600 text-xs pt-16 pb-24 md:pb-16 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Top Footer: Brand + 6 Channel Quick Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-100">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center text-white font-bold italic text-xl shadow-xs">
                S
              </div>
              <span className="text-xl font-black tracking-tighter text-blue-900 font-['Outfit']">
                SAMSUNG <span className="text-blue-600">PREMIER</span>
              </span>
            </div>

            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-sm">
              Sua referência em smartphones Samsung Galaxy originais no Brasil. Compre com facilidade, segurança e atendimento personalizado através dos nossos 6 canais oficiais.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={onOpenConfigModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>Personalizar Links dos 6 Canais</span>
              </button>
            </div>
          </div>

          {/* Col 3: Direct Sales Channels */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-4 font-['Outfit']">
              Nossos 6 Canais
            </h4>
            <ul className="space-y-2.5">
              {channels.map((channel) => (
                <li key={channel.id}>
                  <a
                    id={`footer-channel-${channel.id}`}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors group font-medium"
                  >
                    <ChannelIcon channel={channel.id} size={14} className="group-hover:scale-110 transition-transform text-slate-700" />
                    <span>{channel.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Top Models */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-4 font-['Outfit']">
              Lançamentos
            </h4>
            <ul className="space-y-2 font-medium text-slate-500">
              <li><a href="#modelos" className="hover:text-blue-600 transition-colors">Galaxy S24 Ultra 5G</a></li>
              <li><a href="#modelos" className="hover:text-blue-600 transition-colors">Galaxy Z Fold6 Dobrável</a></li>
              <li><a href="#modelos" className="hover:text-blue-600 transition-colors">Galaxy Z Flip6 Compacto</a></li>
              <li><a href="#modelos" className="hover:text-blue-600 transition-colors">Galaxy S23 FE 5G</a></li>
              <li><a href="#modelos" className="hover:text-blue-600 transition-colors">Galaxy A55 5G</a></li>
              <li><a href="#modelos" className="hover:text-blue-600 transition-colors">Galaxy Buds3 Pro</a></li>
            </ul>
          </div>

          {/* Col 5: Security and Guarantees */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-4 font-['Outfit']">
              Segurança & Garantia
            </h4>
            <div className="space-y-3 font-medium text-slate-600">
              <div className="flex items-center gap-2 text-xs">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Garantia Nacional Samsung 12 Meses</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Envio Expresso com Seguro Total</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Lock className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Compra Protegida & Nota Fiscal</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-xs">
          <p>© 2025 Samsung Premier - Revendedor Autorizado. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#faq" className="hover:underline">Perguntas Frequentes</a>
            <a href="#troca-smart" className="hover:underline">Troca Smart</a>
            <a href={config.googleFormsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Formulário Google</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
