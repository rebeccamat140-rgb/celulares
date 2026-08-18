import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, FileSpreadsheet, ArrowUpRight, RotateCcw } from 'lucide-react';
import { StoreConfig, LeadFormData, SamsungProduct } from '../types';
import { samsungProducts } from '../data/products';
import { ChannelIcon } from './ChannelIcon';

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: StoreConfig;
  preselectedProduct?: {
    product: SamsungProduct;
    storage: string;
    color: string;
  } | null;
}

export const LeadFormModal: React.FC<LeadFormModalProps> = ({
  isOpen,
  onClose,
  config,
  preselectedProduct,
}) => {
  const [formData, setFormData] = useState<LeadFormData>({
    fullName: '',
    phone: '',
    email: '',
    modelInterest: 'Galaxy S24 Ultra 5G',
    storage: '256 GB',
    paymentMethod: 'pix',
    state: 'SP',
    preferredChannel: 'whatsapp',
    message: '',
    hasTradeIn: false,
    tradeInModel: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      setFormData((prev) => ({
        ...prev,
        modelInterest: preselectedProduct.product.name,
        storage: preselectedProduct.storage,
      }));
    }
  }, [preselectedProduct]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const tradeInText = formData.hasTradeIn && formData.tradeInModel
      ? `\n🔄 Celular para Troca Smart: ${formData.tradeInModel}`
      : '';

    const message = `*Pedido / Cotação Samsung Premier*\n` +
      `👤 Nome: ${formData.fullName}\n` +
      `📱 Modelo de Interesse: ${formData.modelInterest} (${formData.storage})\n` +
      `💳 Pagamento: ${formData.paymentMethod === 'pix' ? 'PIX (10% OFF)' : formData.paymentMethod === 'cartao_12x' ? '12x Sem Juros' : 'Troca Smart'}\n` +
      `📍 Estado: ${formData.state}\n` +
      `📞 WhatsApp: ${formData.phone}` +
      tradeInText;

    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;

    if (formData.preferredChannel === 'whatsapp') {
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);
    }
  };

  const brazilianStates = [
    'SP', 'RJ', 'MG', 'RS', 'PR', 'SC', 'BA', 'PE', 'CE', 'GO', 'DF', 'ES', 'MT', 'MS', 'PA', 'PB', 'RN', 'AL', 'SE', 'PI', 'MA', 'TO', 'RO', 'AC', 'AM', 'RR', 'AP'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div
        id="modal-lead-forms"
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-6 p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-['Outfit']">
              Cotação Enviada com Sucesso!
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Recebemos seu pedido para o <strong className="text-blue-600">{formData.modelInterest}</strong>. Um consultor entrará em contato via WhatsApp com os melhores valores e disponibilidade.
            </p>
            <div className="pt-3 flex flex-col gap-2">
              <a
                href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(`Olá! Enviei a cotação no formulário para o modelo ${formData.modelInterest}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs"
              >
                <ChannelIcon channel="whatsapp" size={16} />
                <span>Abrir WhatsApp do Consultor</span>
              </a>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs cursor-pointer"
              >
                Fechar Janela
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
                  Formulário Oficial de Pedido
                </h3>
                <p className="text-xs text-slate-500">
                  Preencha para receber cotação sob medida com desconto no PIX
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Seu Nome *
                </label>
                <input
                  required
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Nome completo"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  WhatsApp com DDD *
                </label>
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(11) 98765-4321"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Modelo Galaxy de Interesse *
                </label>
                <select
                  value={formData.modelInterest}
                  onChange={(e) => setFormData({ ...formData, modelInterest: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden cursor-pointer"
                >
                  {samsungProducts.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} - R$ {(p.pricePromo * 0.9).toFixed(0)} no PIX
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Estado (UF)
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden cursor-pointer"
                >
                  {brazilianStates.map((uf) => (
                    <option key={uf} value={uf}>{uf}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Forma de Pagamento
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden cursor-pointer"
                >
                  <option value="pix">PIX à vista (10% de desconto)</option>
                  <option value="cartao_12x">Cartão em 12x Sem Juros</option>
                  <option value="troca_smart">Troca Smart (Usado na troca)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Canal de Preferência
                </label>
                <select
                  value={formData.preferredChannel}
                  onChange={(e) => setFormData({ ...formData, preferredChannel: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden cursor-pointer"
                >
                  <option value="whatsapp">WhatsApp (Mais Rápido)</option>
                  <option value="instagram">Instagram Direct</option>
                  <option value="mercadolivre">Mercado Livre</option>
                  <option value="shopee">Shopee Chat</option>
                  <option value="facebook">Facebook Messenger</option>
                </select>
              </div>
            </div>

            {/* Trade In Checkbox */}
            <div className="p-3 rounded-2xl bg-blue-50/60 border border-blue-100">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasTradeIn}
                  onChange={(e) => setFormData({ ...formData, hasTradeIn: e.target.checked })}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
                  Tenho um celular usado para abater no valor (Troca Smart)
                </span>
              </label>

              {formData.hasTradeIn && (
                <div className="mt-2">
                  <input
                    type="text"
                    value={formData.tradeInModel}
                    onChange={(e) => setFormData({ ...formData, tradeInModel: e.target.value })}
                    placeholder="Modelo e estado (ex: Galaxy S21 128GB sem avarias)"
                    className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Enviar Pedido de Cotação</span>
            </button>

            <div className="text-center pt-1">
              <a
                href={config.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-blue-600 hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>Ou preencha via Google Forms oficial em nova aba</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
