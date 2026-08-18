import React, { useState, useMemo } from 'react';
import { Search, Smartphone } from 'lucide-react';
import { SamsungProduct, GalaxySeries, StoreConfig } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: SamsungProduct[];
  config: StoreConfig;
  onOpenDetails: (product: SamsungProduct) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  config,
  onOpenDetails,
}) => {
  const [selectedSeries, setSelectedSeries] = useState<GalaxySeries>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price_asc' | 'price_desc' | 'discount'>('popular');

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSeries = selectedSeries === 'all' || product.series === selectedSeries;
        const matchesQuery =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.specs.camera.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSeries && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.pricePromo - b.pricePromo;
        if (sortBy === 'price_desc') return b.pricePromo - a.pricePromo;
        if (sortBy === 'discount') return (b.priceOriginal - b.pricePromo) - (a.priceOriginal - a.pricePromo);
        return (b.reviewsCount || 0) - (a.reviewsCount || 0);
      });
  }, [products, selectedSeries, searchQuery, sortBy]);

  const seriesTabs: { id: GalaxySeries; label: string }[] = [
    { id: 'all', label: 'Todos os Lançamentos' },
    { id: 's_series', label: 'Galaxy S (Ultra & Plus)' },
    { id: 'z_series', label: 'Galaxy Z (Dobráveis)' },
    { id: 'a_series', label: 'Galaxy A (Custo-Benefício)' },
    { id: 'accessories', label: 'Galaxy Buds' },
  ];

  return (
    <section id="modelos" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold uppercase tracking-widest mb-2">
            <Smartphone className="w-3.5 h-3.5" /> Catálogo Oficial Samsung 2025
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight">
            Encontre o Samsung Galaxy ideal para você
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Smartphones originais lacrados na caixa com Nota Fiscal e Garantia Nacional de 1 ano. Escolha e compre pelo canal de sua preferência.
          </p>
        </div>

        {/* Filter and Search Bar Controls */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/90 mb-8 space-y-4">
          {/* Series Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {seriesTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedSeries(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedSeries === tab.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search and Sort Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar modelo (ex: Ultra, 256GB, Titânio)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Ordenar:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                <option value="popular">Mais Populares</option>
                <option value="discount">Maior Desconto PIX</option>
                <option value="price_asc">Menor Preço</option>
                <option value="price_desc">Maior Preço</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid Cards */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                config={config}
                onOpenDetails={onOpenDetails}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 p-8 shadow-xl shadow-slate-100">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 font-['Outfit']">Nenhum modelo encontrado</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
              Não encontramos resultados para "{searchQuery}". Tente outro termo ou limpe os filtros.
            </p>
            <button
              onClick={() => { setSelectedSeries('all'); setSearchQuery(''); }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
            >
              Ver Todos os Modelos
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
