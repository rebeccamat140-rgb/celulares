import React, { useState } from 'react';
import { Menu, X, ShieldCheck, Zap, Sparkles, Settings2, ArrowUpRight } from 'lucide-react';
import { ChannelIcon } from './ChannelIcon';
import { StoreConfig } from '../types';
import { getChannels } from '../data/storeConfig';

interface NavbarProps {
  config: StoreConfig;
  onOpenConfigModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ config, onOpenConfigModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const channels = getChannels(config);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs transition-all">
      {/* Top Notification Promo Bar */}
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4 sm:px-12 font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 mx-auto md:mx-0">
            <span className="inline-flex items-center gap-1 bg-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">
              <Sparkles className="w-3 h-3" /> Oferta Exclusiva 2025
            </span>
            <span className="hidden sm:inline text-slate-300 text-xs">
              10% OFF no PIX • Até 12x Sem Juros • Envio Imediato com Seguro
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-slate-400 text-xs">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Revendedor Autorizado
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-emerald-400" /> Em Estoque
            </span>
            <button
              id="btn-nav-config"
              onClick={onOpenConfigModal}
              className="text-slate-400 hover:text-white flex items-center gap-1 underline transition-colors cursor-pointer"
              title="Configurar links dos canais"
            >
              <Settings2 className="w-3.5 h-3.5" /> Editar Links
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand: Samsung Premier */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center text-white font-bold italic text-xl shadow-xs group-hover:scale-105 transition-transform">
              S
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-blue-900 font-['Outfit']">
                SAMSUNG <span className="text-blue-600 font-extrabold">PREMIER</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1 hidden sm:block">
                Loja Oficial de Celulares
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-500">
            <a href="#modelos" className="hover:text-blue-600 transition-colors">
              Lançamentos
            </a>
            <a href="#canais" className="hover:text-blue-600 transition-colors">
              Nossos 6 Canais
            </a>
            <a href="#troca-smart" className="hover:text-blue-600 transition-colors">
              Troca Smart
            </a>
            <a href="#forms" className="hover:text-blue-600 transition-colors">
              Formulário
            </a>
            <a href="#avaliacoes" className="hover:text-blue-600 transition-colors">
              Avaliações
            </a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">
              Suporte
            </a>
          </nav>

          {/* Right Action Channels */}
          <div className="hidden md:flex items-center gap-3">
            <a
              id="btn-header-whatsapp"
              href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappDefaultMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-xs active:scale-95"
            >
              <ChannelIcon channel="whatsapp" size={15} />
              <span>WhatsApp</span>
            </a>

            <a
              id="btn-header-forms"
              href={config.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-xs active:scale-95"
            >
              <span>Abrir Formulário</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-6 pt-4 pb-6 space-y-4 shadow-xl">
          <div className="grid grid-cols-2 gap-2 text-sm font-semibold text-slate-700">
            <a
              href="#modelos"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 hover:text-blue-600"
            >
              📱 Lançamentos
            </a>
            <a
              href="#canais"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 hover:text-blue-600"
            >
              🌐 6 Canais de Venda
            </a>
            <a
              href="#troca-smart"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 hover:text-blue-600"
            >
              🔄 Troca Smart
            </a>
            <a
              href="#forms"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 hover:text-blue-600"
            >
              📋 Formulário
            </a>
          </div>

          <div className="pt-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
              Canais Oficiais:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {channels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  onClick={() => setMobileMenuOpen(false)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white text-xs font-bold text-slate-700 shadow-2xs"
                >
                  <span className="mb-1">{channel.shortName}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <a
              href={config.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm text-center shadow-xs flex items-center justify-center gap-2"
            >
              <span>Abrir Formulário no Google Forms</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
