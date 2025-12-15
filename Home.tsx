import React from 'react';
import { Briefcase, Car, TrendingUp, ShieldCheck, Map, ChevronDown, MessageCircle, Truck, Calendar, MapPin, Palette, BarChart3, RefreshCw, Check, ArrowRight } from 'lucide-react';

interface Props {
  onSelectRole: (role: 'advertiser' | 'driver') => void;
}

export const Home: React.FC<Props> = ({ onSelectRole }) => {
  const whatsappLink = "https://wa.me/555596308187";
  const directWhatsappLink = "https://api.whatsapp.com/send/?phone=555596308187&text&type=phone_number&app_absent=0";

  return (
    <div className="flex flex-col items-center animate-fadeIn pb-12">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[75vh] px-4 space-y-8 w-full max-w-5xl mx-auto pt-12 md:pt-0 text-center">
        <div className="space-y-6 max-w-4xl">
          <span className="inline-block py-1 px-3 rounded-full bg-brand-cyan/10 text-brand-cyan font-bold text-sm md:text-base tracking-widest uppercase mb-2">
            AGORA EM SANTA MARIA - RS
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-brand-dark tracking-tight leading-tight">
            A mídia que <br />
            <span className="text-brand-cyan">roda por você.</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-700 max-w-3xl mx-auto">
            Painéis de LED inteligentes sobre carros de aplicativo. A primeira empresa de publicidade móvel com geolocalização da região central.
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mt-8">
          <a 
            href={directWhatsappLink}
            target="_blank"
            rel="noreferrer"
            className="block group relative overflow-hidden bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border-2 border-transparent hover:border-brand-cyan text-left transform hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Briefcase size={100} />
            </div>
            <div className="bg-brand-cyan/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-brand-cyan">
               <Briefcase size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Sou Anunciante</h3>
            <p className="text-gray-500 mb-4 text-sm">Quero divulgar minha marca pela cidade com alto impacto visual.</p>
            <span className="text-brand-cyan font-bold flex items-center group-hover:gap-2 transition-all">
              Criar Campanha agora <ArrowRight size={18} className="ml-1" />
            </span>
          </a>

          <a 
            href={directWhatsappLink}
            target="_blank"
            rel="noreferrer"
            className="block group relative overflow-hidden bg-brand-dark p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all text-left transform hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Car size={100} className="text-white" />
            </div>
             <div className="bg-white/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-white">
               <Car size={24} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Sou Motorista</h3>
            <p className="text-gray-400 mb-4 text-sm">Quero instalar o painel de LED no meu carro e aumentar minha renda.</p>
            <span className="text-brand-cyan font-bold flex items-center group-hover:gap-2 transition-all">
              Fazer Cadastro <ArrowRight size={18} className="ml-1" />
            </span>
          </a>
        </div>

        {/* Primary WhatsApp CTA */}
        <div className="w-full max-w-3xl mt-4">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform transform active:scale-95"
          >
            <MessageCircle size={24} />
            Falar conosco no WhatsApp agora
          </a>
        </div>

        {/* Movimento text block */}
        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto border-t border-gray-200 pt-8 mt-8">
            <strong className="block text-brand-dark mb-2 text-xl">Movimento que gera resultados</strong>
            Inovamos a publicidade pelas ruas de Santa Maria com inteligência de dados e impacto visual em placas de LED sobre carros de app.
        </p>

      </section>

      {/* Stats Bar */}
      <section className="w-full bg-gray-900 text-white py-12 mt-16 shadow-inner">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="p-4 border-b md:border-b-0 md:border-r border-gray-700 last:border-0">
            <h4 className="text-3xl font-extrabold text-brand-cyan mb-2">150k+</h4>
            <p className="text-sm font-medium uppercase tracking-wide text-gray-300">Impactos/mês</p>
            <p className="text-xs text-gray-500 mt-1">Sua marca vista todos os dias</p>
          </div>
          <div className="p-4 border-b md:border-b-0 md:border-r border-gray-700 last:border-0">
            <h4 className="text-xl font-bold text-brand-cyan mb-2">Criação Inclusa</h4>
            <p className="text-sm font-medium uppercase tracking-wide text-gray-300">Design Profissional</p>
            <p className="text-xs text-gray-500 mt-1">Produzido para maximizar impacto</p>
          </div>
          <div className="p-4 border-b md:border-b-0 md:border-r border-gray-700 last:border-0">
            <h4 className="text-xl font-bold text-brand-cyan mb-2">100% Auditável</h4>
            <p className="text-sm font-medium uppercase tracking-wide text-gray-300">Dados Comprovados</p>
            <p className="text-xs text-gray-500 mt-1">Métricas reais de GPS</p>
          </div>
          <div className="p-4">
            <h4 className="text-xl font-bold text-brand-cyan mb-2">Monitoramento</h4>
            <p className="text-sm font-medium uppercase tracking-wide text-gray-300">Veiculação Ativa</p>
            <p className="text-xs text-gray-500 mt-1">Otimização em tempo real</p>
          </div>
        </div>
      </section>

      {/* Benefits Section (6 Grid) */}
      <section className="w-full bg-white py-16 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6">Por que escolher a Converta Mídia?</h2>
          <div className="h-1 w-24 bg-brand-cyan mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Card 1 */}
          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100">
            <div className="bg-brand-cyan w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-white shadow-lg shadow-cyan-200">
              <Truck size={24} />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-3">PUBLICIDADE MÓVEL INTELIGENTE</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Sua marca circulando pela cidade e alcançando pontos onde outdoors fixos não chegam. Mais movimento, mais atenção e impacto real todos os dias.</p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100">
            <div className="bg-brand-cyan w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-white shadow-lg shadow-cyan-200">
              <Calendar size={24} />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-3">ATIVO TODOS OS DIAS</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Presença diária nas ruas de Santa Maria, passando pelos horários e locais de maior fluxo para maximizar sua exposição.</p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100">
            <div className="bg-brand-cyan w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-white shadow-lg shadow-cyan-200">
              <MapPin size={24} />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-3">ANÚNCIOS GEOLOCALIZADOS</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Nossas placas possuem chip de rastreamento interno. Acompanhamos a rota e ajustamos a estratégia para ampliar alcance e precisão.</p>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100">
            <div className="bg-brand-cyan w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-white shadow-lg shadow-cyan-200">
              <Palette size={24} />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-3">CRIATIVOS PERSONALIZADOS</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Criamos seus anúncios do zero, tudo 100% pensado para o seu nicho. A mensagem certa, no momento certo, entregue no lugar certo.</p>
          </div>

          {/* Card 5 */}
          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100">
            <div className="bg-brand-cyan w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-white shadow-lg shadow-cyan-200">
              <BarChart3 size={24} />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-3">RELATÓRIOS DE DESEMPENHO</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Receba relatórios claros com métricas relevantes: rotas, regiões percorridas e estimativa de impacto. Transparência total.</p>
          </div>

          {/* Card 6 */}
          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100">
            <div className="bg-brand-cyan w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-white shadow-lg shadow-cyan-200">
              <RefreshCw size={24} />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-3">OTIMIZAÇÃO CONSTANTE</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Nada fica parado. Nossa equipe monitora sua campanha e faz ajustes contínuos, garantindo que cada dia traga um resultado melhor.</p>
          </div>
        </div>
      </section>

      {/* CTA Conversion Section */}
      <section className="w-full bg-brand-dark py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-cyan/10 to-transparent pointer-events-none"></div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="md:w-3/5 space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              Sua marca rodando por todos os cantos da cidade.
            </h2>
            <p className="text-gray-300 text-lg">
              Chega de mídia estática e sem alcance. Coloque sua campanha para rodar por toda Santa Maria — com dados reais que provam o impacto entregue.
            </p>
            <ul className="space-y-3 mt-6">
              {[
                "Geolocalização inclusa",
                "Relatórios de desempenho",
                "Criativos personalizados pela nossa equipe",
                "Troca de campanhas sempre que precisar",
                "Ajustes e otimização com base em métricas"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center text-white font-medium">
                  <div className="bg-brand-cyan rounded-full p-1 mr-3">
                    <Check size={12} className="text-brand-dark" strokeWidth={4} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-2/5 flex flex-col items-center justify-center">
            <a 
              href={directWhatsappLink}
              target="_blank"
              rel="noreferrer"
              className="w-full md:w-auto bg-brand-cyan hover:bg-cyan-400 text-brand-dark text-xl font-bold py-5 px-10 rounded-full shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3"
            >
              Quero Anunciar Agora
              <ArrowRight size={24} />
            </a>
            <p className="text-gray-400 text-sm mt-4 text-center">Comece a circular em menos de 1h</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Dúvidas Frequentes</h2>
        <div className="space-y-4">
          <FAQItem 
            question="Como funciona o anúncio?" 
            answer="Seu vídeo ou imagem é exibido em painéis de LED de alta resolução instalados no topo de carros de transporte por aplicativo. O anúncio roda em loop enquanto o carro circula pela cidade." 
          />
          <FAQItem 
            question="Quanto tempo demora para ativar minha campanha?" 
            answer="É muito rápido! Após o envio do seu criativo e a confirmação do pagamento, sua campanha pode estar rodando nas ruas em até 1 hora." 
          />
          <FAQItem 
            question="Sou motorista, preciso pagar algo?" 
            answer="Não. O motorista parceiro recebe pela exibição dos anúncios. Nós fornecemos e instalamos o equipamento sem custo de adesão, mediante análise de perfil e disponibilidade." 
          />
          <FAQItem 
            question="Qual o formato do arquivo para o anúncio?" 
            answer="Aceitamos imagens (JPG/PNG) e vídeos curtos (MP4). Recomendamos arquivos leves e com alto contraste para melhor visualização no LED." 
          />
        </div>
        
        {/* Secondary WhatsApp CTA */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Ainda tem perguntas?</h3>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:-translate-y-1"
          >
            <MessageCircle size={24} />
            Falar Conosco no WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border border-gray-200 rounded-lg bg-white overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-700">{question}</span>
        <ChevronDown size={20} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-6 py-4 bg-gray-50 text-gray-600 text-sm border-t border-gray-100">
          {answer}
        </div>
      )}
    </div>
  );
};