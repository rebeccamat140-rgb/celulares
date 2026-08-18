import React from 'react';
import { ShieldCheck, Truck, CreditCard, Award } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const benefits = [
    {
      icon: ShieldCheck,
      title: '100% Original Anatel',
      desc: 'Smartphones novos, lacrados na caixa e homologados com Nota Fiscal.',
      color: 'text-blue-700',
      bg: 'bg-blue-50',
    },
    {
      icon: Award,
      title: 'Garantia Samsung 1 Ano',
      desc: 'Cobertura nacional em qualquer autorizada Samsung Brasil.',
      color: 'text-emerald-700',
      bg: 'bg-emerald-50',
    },
    {
      icon: Truck,
      title: 'Envio Imediato 24h',
      desc: 'Despacho com seguro total de transporte e código de rastreio.',
      color: 'text-blue-700',
      bg: 'bg-blue-50',
    },
    {
      icon: CreditCard,
      title: 'Até 12x Sem Juros',
      desc: 'Ou 10% de desconto imediato à vista no pagamento via PIX.',
      color: 'text-purple-700',
      bg: 'bg-purple-50',
    },
  ];

  return (
    <section className="py-10 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="flex items-start gap-3.5 p-5 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-100/70 hover:border-blue-200 transition-all"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${b.bg} ${b.color} border border-slate-100`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 font-['Outfit'] uppercase tracking-wider">
                    {b.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

