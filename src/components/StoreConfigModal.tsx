import React, { useState } from 'react';
import { X, Save, RotateCcw, CheckCircle2, Link2, Smartphone } from 'lucide-react';
import { StoreConfig } from '../types';
import { initialStoreConfig } from '../data/storeConfig';
import { ChannelIcon } from './ChannelIcon';

interface StoreConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: StoreConfig;
  onSave: (newConfig: StoreConfig) => void;
}

export const StoreConfigModal: React.FC<StoreConfigModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const [formConfig, setFormConfig] = useState<StoreConfig>(config);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formConfig);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 900);
  };

  const handleReset = () => {
    setFormConfig(initialStoreConfig);
    onSave(initialStoreConfig);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div
        id="modal-store-config"
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <Link2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
              Personalizar Links dos 6 Canais
            </h3>
            <p className="text-xs text-slate-500">
              Altere para os seus links reais (WhatsApp, Facebook, Instagram, Mercado Livre, Shopee e Forms).
            </p>
          </div>
        </div>

        {savedSuccess && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Links salvos e atualizados com sucesso!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* WhatsApp Number */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <ChannelIcon channel="whatsapp" size={14} className="text-emerald-600" />
                <span>WhatsApp (Apenas números com DDI + DDD)</span>
              </label>
              <input
                type="text"
                value={formConfig.whatsappNumber}
                onChange={(e) => setFormConfig({ ...formConfig, whatsappNumber: e.target.value.replace(/\D/g, '') })}
                placeholder="Ex: 5511987654321"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            {/* Instagram URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <ChannelIcon channel="instagram" size={14} className="text-pink-600" />
                <span>Link do Instagram</span>
              </label>
              <input
                type="url"
                value={formConfig.instagramUrl}
                onChange={(e) => setFormConfig({ ...formConfig, instagramUrl: e.target.value })}
                placeholder="https://instagram.com/sualoja"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            {/* Facebook URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <ChannelIcon channel="facebook" size={14} className="text-blue-600" />
                <span>Link do Facebook</span>
              </label>
              <input
                type="url"
                value={formConfig.facebookUrl}
                onChange={(e) => setFormConfig({ ...formConfig, facebookUrl: e.target.value })}
                placeholder="https://facebook.com/sualoja"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            {/* Mercado Livre URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <ChannelIcon channel="mercadolivre" size={14} className="text-amber-500" />
                <span>Link do Mercado Livre</span>
              </label>
              <input
                type="url"
                value={formConfig.mercadoLivreUrl}
                onChange={(e) => setFormConfig({ ...formConfig, mercadoLivreUrl: e.target.value })}
                placeholder="https://lista.mercadolivre.com.br/..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            {/* Shopee URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <ChannelIcon channel="shopee" size={14} className="text-orange-600" />
                <span>Link da Shopee</span>
              </label>
              <input
                type="url"
                value={formConfig.shopeeUrl}
                onChange={(e) => setFormConfig({ ...formConfig, shopeeUrl: e.target.value })}
                placeholder="https://shopee.com.br/sualoja"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            {/* Google Forms URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <ChannelIcon channel="forms" size={14} className="text-indigo-600" />
                <span>Link do Google Forms</span>
              </label>
              <input
                type="url"
                value={formConfig.googleFormsUrl}
                onChange={(e) => setFormConfig({ ...formConfig, googleFormsUrl: e.target.value })}
                placeholder="https://docs.google.com/forms/d/..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar Padrões</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Salvar Alterações</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
