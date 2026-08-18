import React, { useState } from 'react';
import { Sparkles, Eye, Camera, Battery, ArrowUpRight } from 'lucide-react';
import { SamsungProduct, StoreConfig } from '../types';
import { ChannelIcon } from './ChannelIcon';

interface ProductCardProps {
  product: SamsungProduct;
  config: StoreConfig;
  onOpenDetails: (product: SamsungProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  config,
  onOpenDetails,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedStorage, setSelectedStorage] = useState(product.storageOptions[0] || '');

  const pixPrice = product.pricePromo * (1 - product.pixDiscountPercent / 100);
  const installmentValue = product.pricePromo / product.installmentsCount;

  // Custom tailored WhatsApp message for this product
  const getCustomWhatsAppLink = () => {
    const message = `Olá! Tenho interesse no ${product.name} na cor ${selectedColor} (${selectedStorage}). Qual o valor final com desconto no PIX e prazo de entrega?`;
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/90 hover:shadow-2xl hover:shadow-blue-100/60 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1"
    >
      {/* Card Header with Badges & Image */}
      <div className="relative p-5 pb-0">
        {/* Top Badges */}
        <div className="absolute top-7 left-7 right-7 z-10 flex items-center justify-between pointer-events-none">
          <div className="flex flex-col gap-1.5">
            {product.isNew && (
              <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                <Sparkles className="w-3 h-3" /> Lançamento
              </span>
            )}
            {product.isBestSeller && (
              <span className="inline-flex items-center gap-1 bg-amber-500 text-slate-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                Mais Vendido
              </span>
            )}
          </div>

          <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            {product.pixDiscountPercent}% OFF no PIX
          </span>
        </div>

        {/* Product Image Frame */}
        <div
          onClick={() => onOpenDetails(product)}
          className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-50 cursor-pointer group/img border border-slate-100"
        >
          <img
            src={product.images.primary}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-white/95 text-slate-900 font-bold text-xs px-3 py-1.5 rounded-xl shadow-md flex items-center gap-1.5 backdrop-blur-xs">
              <Eye className="w-3.5 h-3.5 text-blue-600" /> Ver Detalhes
            </span>
          </div>
        </div>

        {/* Color Swatch Selector */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">Cor:</span>
            {product.colors.map((color) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColor(color.name)}
                title={color.name}
                className={`w-5 h-5 rounded-full transition-transform border cursor-pointer ${
                  selectedColor === color.name
                    ? 'ring-2 ring-blue-600 ring-offset-2 scale-110 border-transparent'
                    : 'border-slate-300 hover:scale-110'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold text-slate-600 truncate max-w-[120px]">
            {selectedColor}
          </span>
        </div>

        {/* Storage Capacity Selector */}
        <div className="mt-3 flex items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">Memória:</span>
          <div className="flex flex-wrap gap-1">
            {product.storageOptions.map((storage) => (
              <button
                key={storage}
                type="button"
                onClick={() => setSelectedStorage(storage)}
                className={`text-[11px] font-bold px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                  selectedStorage === storage
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {storage}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Card Body: Title, Specs, Pricing */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
            {product.seriesLabel}
          </span>
          <h3 className="text-xl font-bold text-slate-900 mt-0.5 group-hover:text-blue-600 transition-colors font-['Outfit']">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Quick Specs Bar */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-600 font-medium">
            <div className="flex items-center gap-1.5 truncate" title={product.specs.camera}>
              <Camera className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="truncate">{product.specs.camera.split('(')[0]}</span>
            </div>
            <div className="flex items-center gap-1.5 truncate" title={product.specs.battery}>
              <Battery className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">{product.specs.battery.split('(')[0]}</span>
            </div>
          </div>
        </div>

        {/* Pricing Box */}
        <div className="mt-5 pt-4 border-t border-slate-100 bg-slate-50/60 -mx-5 -mb-5 p-5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-400 line-through">
              De R$ {product.priceOriginal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Economize R$ {(product.priceOriginal - pixPrice).toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </span>
          </div>

          <div className="mt-1">
            <div className="text-2xl font-black text-slate-900 font-['Outfit']">
              R$ {pixPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-xs font-bold text-emerald-600 ml-1.5">no PIX</span>
            </div>
            <div className="text-xs text-slate-500 font-medium">
              ou em até <strong className="text-slate-800">{product.installmentsCount}x de R$ {installmentValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> sem juros
            </div>
          </div>

          {/* Action Channels Buttons */}
          <div className="mt-4 space-y-2">
            {/* Primary WhatsApp Direct CTA */}
            <a
              id={`card-whatsapp-${product.id}`}
              href={getCustomWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs active:scale-98 transition-all"
            >
              <ChannelIcon channel="whatsapp" size={15} />
              <span>Comprar via WhatsApp (Desconto PIX)</span>
            </a>

            {/* Secondary Multi-Channel Action Row (Mercado Livre, Shopee, Forms) */}
            <div className="grid grid-cols-3 gap-1.5">
              <a
                id={`card-ml-${product.id}`}
                href={product.links.mercadolivre || config.mercadoLivreUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Comprar no Mercado Livre"
                className="py-2 px-1.5 rounded-xl bg-[#FFE600] hover:bg-amber-300 text-slate-950 font-black text-[11px] flex items-center justify-center gap-1 transition-colors"
              >
                <ChannelIcon channel="mercadolivre" size={13} />
                <span className="truncate">M. Livre</span>
              </a>

              <a
                id={`card-shopee-${product.id}`}
                href={product.links.shopee || config.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Comprar na Shopee"
                className="py-2 px-1.5 rounded-xl bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold text-[11px] flex items-center justify-center gap-1 transition-colors"
              >
                <ChannelIcon channel="shopee" size={13} />
                <span className="truncate">Shopee</span>
              </a>

              <a
                id={`card-forms-${product.id}`}
                href={config.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Abrir Formulário no Google Forms"
                className="py-2 px-1.5 rounded-xl bg-[#673AB7] hover:bg-purple-700 text-white font-bold text-[11px] flex items-center justify-center gap-1 transition-colors"
              >
                <ChannelIcon channel="forms" size={13} />
                <span className="truncate">Forms</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
