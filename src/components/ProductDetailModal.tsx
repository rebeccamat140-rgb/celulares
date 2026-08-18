import React, { useState } from 'react';
import { X, Sparkles, ShieldCheck, Truck, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { SamsungProduct, StoreConfig } from '../types';
import { ChannelIcon } from './ChannelIcon';

interface ProductDetailModalProps {
  product: SamsungProduct | null;
  config: StoreConfig;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  config,
  onClose,
}) => {
  if (!product) return null;

  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedStorage, setSelectedStorage] = useState(product.storageOptions[0] || '');

  const pixPrice = product.pricePromo * (1 - product.pixDiscountPercent / 100);
  const installmentValue = product.pricePromo / product.installmentsCount;

  const whatsappMsg = `Olá! Tenho interesse no ${product.name} na cor ${selectedColor} (${selectedStorage}). Gostaria de fechar pelo WhatsApp com o desconto do PIX de R$ ${pixPrice.toFixed(2)}.`;
  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div
        id="modal-product-detail"
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8"
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
          
          {/* Left Column: Image & Highlights */}
          <div className="md:col-span-5 bg-slate-50/70 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100">
            <div>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                {product.seriesLabel}
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-1 font-['Outfit']">
                {product.name}
              </h3>

              {/* Main Image */}
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-white border border-slate-100 my-4 shadow-xs">
                <img
                  src={product.images.primary}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Color Selector */}
              <div className="space-y-1.5 mb-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Cor selecionada:</span>
                  <span className="font-bold text-blue-600">{selectedColor}</span>
                </div>
                <div className="flex items-center gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedColor === c.name
                          ? 'border-blue-600 bg-blue-50 text-blue-900 ring-1 ring-blue-600'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full border border-slate-300" style={{ backgroundColor: c.hex }} />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Storage Selector */}
              <div className="space-y-1.5 mb-4">
                <span className="text-xs font-semibold text-slate-700">Armazenamento:</span>
                <div className="flex flex-wrap gap-2">
                  {product.storageOptions.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedStorage(s)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedStorage === s
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Badges footer in left col */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-blue-600" /> Garantia 12 Meses
              </span>
              <span className="flex items-center gap-1">
                <Truck className="w-4 h-4 text-blue-600" /> Envio Seguro
              </span>
            </div>
          </div>

          {/* Right Column: Complete Specs & Buy Channel Actions */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              {/* Product description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {/* Highlights */}
              <div className="mt-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Principais Destaques
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Specifications Grid */}
              <div className="mt-5 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-3">
                  Especificações Técnicas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Tela</span>
                    <span className="font-semibold text-slate-800">{product.specs.screen}</span>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Câmeras</span>
                    <span className="font-semibold text-slate-800">{product.specs.camera}</span>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Processador</span>
                    <span className="font-semibold text-slate-800">{product.specs.processor}</span>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Bateria</span>
                    <span className="font-semibold text-slate-800">{product.specs.battery}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing and Channel CTAs */}
            <div className="pt-4 border-t border-slate-100 bg-slate-50/60 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 p-6 sm:p-8">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="text-xs text-slate-400 line-through">
                    De R$ {product.priceOriginal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                  <div className="text-3xl font-black text-slate-900 font-['Outfit']">
                    R$ {pixPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    <span className="text-xs font-bold text-emerald-600 ml-2">no PIX (-10%)</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500">ou no cartão</span>
                  <div className="text-sm font-bold text-slate-800">
                    12x de R$ {installmentValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </div>
                </div>
              </div>

              {/* Channel buttons for this product */}
              <div className="space-y-2.5">
                <a
                  id="modal-btn-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs active:scale-98 transition-all"
                >
                  <ChannelIcon channel="whatsapp" size={18} />
                  <span>Comprar Agora no WhatsApp</span>
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    id="modal-btn-ml"
                    href={product.links.mercadolivre || config.mercadoLivreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-2 rounded-xl bg-[#FFE600] hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ChannelIcon channel="mercadolivre" size={15} />
                    <span>Mercado Livre</span>
                  </a>

                  <a
                    id="modal-btn-shopee"
                    href={product.links.shopee || config.shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-2 rounded-xl bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ChannelIcon channel="shopee" size={15} />
                    <span>Shopee</span>
                  </a>

                  <a
                    id="modal-btn-forms"
                    href={config.googleFormsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-2 rounded-xl bg-[#673AB7] hover:bg-purple-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ChannelIcon channel="forms" size={15} />
                    <span>Forms</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
