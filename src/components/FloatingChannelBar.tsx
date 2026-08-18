import React, { useState } from 'react';
import { Sparkles, ChevronUp, ChevronDown, FileSpreadsheet, ArrowUpRight } from 'lucide-react';
import { StoreConfig } from '../types';
import { ChannelIcon } from './ChannelIcon';
import { getChannels } from '../data/storeConfig';

interface FloatingChannelBarProps {
  config: StoreConfig;
}

export const FloatingChannelBar: React.FC<FloatingChannelBarProps> = ({ config }) => {
  const [expanded, setExpanded] = useState(false);
  const channels = getChannels(config);

  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappDefaultMessage)}`;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {/* Expanded Multi-Channel Speed Dial popup */}
      {expanded && (
        <div className="bg-white p-3.5 rounded-3xl border border-slate-100 shadow-2xl shadow-slate-300/60 space-y-2 animate-fade-in w-64 text-slate-900">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Escolha seu Canal:
            </span>
            <button
              onClick={() => setExpanded(false)}
              className="text-slate-400 hover:text-slate-700 text-xs font-semibold"
            >
              Fechar
            </button>
          </div>

          <div className="space-y-1.5">
            {channels.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                onClick={() => setExpanded(false)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded-2xl bg-slate-50 hover:bg-blue-50 text-xs font-semibold transition-colors group border border-slate-100/80"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-xl flex items-center justify-center ${channel.bgColor} ${channel.textColor} shadow-2xs`}>
                    <ChannelIcon channel={channel.id} size={14} />
                  </div>
                  <span className="font-medium text-slate-800">{channel.shortName}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Main floating action buttons */}
      <div className="flex items-center gap-2">
        {/* Toggle other 5 channels button */}
        <button
          id="btn-floating-all-channels"
          onClick={() => setExpanded(!expanded)}
          className="px-3.5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xl border border-slate-700 flex items-center gap-1.5 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Ver todos os canais de atendimento"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">6 Canais</span>
          {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>

        {/* Floating Forms button */}
        <a
          id="btn-floating-forms"
          href={config.googleFormsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-600/30 flex items-center justify-center transition-all transform hover:scale-110 active:scale-95"
          title="Abrir Formulário no Google Forms"
        >
          <FileSpreadsheet className="w-5 h-5" />
        </a>

        {/* Big WhatsApp Floating Button */}
        <a
          id="btn-floating-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs shadow-xl shadow-emerald-500/30 transition-all transform hover:scale-105 active:scale-95"
          title="Falar no WhatsApp"
        >
          <ChannelIcon channel="whatsapp" size={20} />
          <span className="hidden sm:inline">WhatsApp Online</span>
        </a>
      </div>
    </div>
  );
};
