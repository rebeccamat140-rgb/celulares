import React from 'react';
import { FileSpreadsheet, ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles, Clock, MessageSquare } from 'lucide-react';
import { StoreConfig } from '../types';

interface FormsSectionProps {
  config: StoreConfig;
}

export const FormsSection: React.FC<FormsSectionProps> = ({ config }) => {
  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de tirar dúvidas sobre o formulário de pedido da Galaxy Store.')}`;

  return (
    <section id="forms" className="py-16 bg-slate-50/70 text-slate-900 relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-2xl shadow-blue-100/60 relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-72 h-72 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Column: Information & Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest">
                <FileSpreadsheet className="w-3.5 h-3.5" /> Formulário Oficial Google Forms
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Outfit']">
                Solicite sua cotação personalizada e garanta seu Samsung com desconto
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Ao preencher nosso <strong className="text-slate-900">Google Forms Oficial</strong>, nossa equipe de consultores recebe suas preferências em tempo real para calcular a melhor condição de pagamento, frete expresso para sua região e avaliação na <strong className="text-blue-600">Troca Smart</strong>.
              </p>

              {/* Benefits Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-8 h-8 rounded-xl bg-blue-100/80 text-blue-600 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Retorno em até 15 min</span>
                    <span className="text-[11px] text-slate-500">Atendimento prioritário de plantão</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Desconto de Lote PIX</span>
                    <span className="text-[11px] text-slate-500">Até 10% OFF direto na cotação</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-8 h-8 rounded-xl bg-purple-100/80 text-purple-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Reserva de Estoque</span>
                    <span className="text-[11px] text-slate-500">Garante a cor e memória desejada</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-8 h-8 rounded-xl bg-amber-100/80 text-amber-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Troca Smart Samsung</span>
                    <span className="text-[11px] text-slate-500">Avaliação do seu usado na hora</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: High-Impact Direct External CTA Card */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl text-center space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center mx-auto shadow-inner">
                  <FileSpreadsheet className="w-8 h-8 text-blue-300" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-['Outfit']">
                    Preencher Formulário Oficial
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Você será redirecionado para a página segura do nosso formulário no Google Docs.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    id="btn-open-google-forms-cta"
                    href={config.googleFormsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-2xl bg-blue-500 hover:bg-blue-400 text-white font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 hover:scale-[1.02] active:scale-98"
                  >
                    <span>Abrir Google Forms</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </a>

                  <a
                    id="btn-forms-whatsapp-alternative"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 border border-white/10"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>Prefere falar direto no WhatsApp?</span>
                  </a>
                </div>

                <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  <span>Ambiente seguro e oficial Samsung Premier</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
