
import React from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  FileText,
  Video,
  Bot,
  Users,
  ShieldCheck,
  BookOpen,
  Sparkles,
  Quote
} from 'lucide-react';

// Reusable Components
const Button: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary';
}> = ({ children, className = '', onClick, href, variant = 'primary' }) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2 text-lg inline-flex cursor-pointer";
  const variants = {
    primary: "bg-amber-600 hover:bg-amber-700 text-white",
    secondary: "bg-sky-700 hover:bg-sky-800 text-white"
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};

const SectionHeading: React.FC<{
  title: string;
  subtitle?: string;
  light?: boolean;
}> = ({ title, subtitle, light = false }) => (
  <div className="text-center mb-12">
    <h2 className={`text-3xl md:text-4xl font-serif mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-sky-100' : 'text-slate-600'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

const App: React.FC = () => {
  const CHECKOUT_URL = "https://payfast.greenn.com.br/153513";

  const handleScrollToOffer = () => {
    const element = document.getElementById('offer');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Header / Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-sky-700 p-1.5 rounded-lg">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-slate-800 tracking-tight">Anamnese Cristã</span>
          </div>
          <button
            onClick={handleScrollToOffer}
            className="text-sky-700 font-semibold hover:text-sky-800 transition-colors hidden sm:block"
          >
            Ver Oferta
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-4 bg-gradient-to-b from-sky-50 to-white overflow-hidden">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="inline-block bg-sky-100 text-sky-800 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-6 animate-fade-in">
            Para Terapeutas, Psicólogos e Líderes
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-slate-900 leading-tight mb-8">
            Receba o Modelo Pronto de <br />
            <span className="text-sky-700 italic">Anamnese Cristã</span> em PDF + Word
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Com Perguntas Estratégicas e Prompts de IA para Conduzir Sessões do Início ao Fim. Elimine a insegurança nos atendimentos e tenha em mãos um roteiro validado.2
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button href={CHECKOUT_URL}>
              Quero Garantir por R$17
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-sky-600/10 blur-3xl rounded-full -z-10 transform -translate-y-12"></div>
            <img
              src="https://tonyrobert.com.br/wp-content/uploads/2026/02/unnamed-1.jpg"
              alt="Estrutura de Anamnese Cristã"
              className="rounded-2xl shadow-2xl border-4 border-white mx-auto w-full max-w-4xl object-cover"
            />
          </div>
        </div>
      </header>

      {/* Pain Points Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <SectionHeading
            title="Já sentiu que poderia ter entregado mais na sessão?"
            subtitle="A falta de uma estrutura clara gera insegurança e compromete o resultado do atendimento."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Já travou durante um atendimento por não saber a pergunta certa?",
              "Já perdeu tempo tentando organizar as informações do paciente?",
              "Sente que seus atendimentos poderiam ser mais profundos?",
              "Fica inseguro se está abordando tudo o que é necessário?",
              "Tem dificuldade em unir a técnica com a visão cristã?",
              "Sente que improvisa demais e falta profissionalismo?"
            ].map((pain, index) => (
              <div key={index} className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl hover:shadow-md transition-shadow group">
                <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <p className="text-slate-700 leading-snug">{pain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-4 bg-sky-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl"></div>
        <div className="container mx-auto max-w-6xl">
          <SectionHeading
            title="O que você vai conquistar?"
            subtitle="Transforme sua prática com ferramentas que trazem segurança e resultado."
            light
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-all">
              <div className="bg-sky-500 w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Roteiro Estruturado</h3>
              <p className="text-sky-100">Conduza a sessão do início ao fechamento com segurança, sabendo exatamente o que perguntar.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-all">
              <div className="bg-sky-500 w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Profundidade com IA</h3>
              <p className="text-sky-100">Prompts prontos para usar na IA e descobrir pontos cegos nas respostas do paciente.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-all">
              <div className="bg-sky-500 w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Segurança Profissional</h3>
              <p className="text-sky-100">Uma ferramenta que organiza seu raciocínio clínico e te dá autoridade desde o primeiro atendimento.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Tony Robert Section */}
      <section className="py-24 px-4 bg-white overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 relative">
              <div className="absolute -inset-4 bg-sky-100 rounded-full blur-2xl opacity-70 -z-10"></div>
              <img
                src="https://www.terapiacristatms.com.br/assets/tony-robert-CrFkOKSK.png"
                alt="Tony Robert"
                className="w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </div>
            <div className="md:w-1/2 space-y-6">
              <div className="inline-block bg-sky-700 text-white px-4 py-1 rounded-lg text-sm font-bold mb-2">O Autor</div>
              <h2 className="text-4xl font-serif text-slate-900">Eu sou Tony Robert</h2>
              <p className="text-xl font-medium text-sky-800">
                Terapeuta, escritor, palestrante, mentor, formador e criador da Terapia Messiânica Sistêmica.
              </p>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <div className="flex gap-4">
                  <Quote className="w-12 h-12 text-sky-200 shrink-0 transform -translate-y-2" />
                  <p className="italic">
                    "Antes de formar pessoas, eu precisei me formar por dentro. Antes de ajudar outros, precisei encarar minhas próprias feridas."
                  </p>
                </div>
                <p>
                  E após atender centenas de pessoas, estou aqui agora para levar meu chamado mais longe, com a permissão do Pai.
                </p>
              </div>
              <Button onClick={handleScrollToOffer} className="mt-4">
                Quero conhecer o método
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Content (What you get) */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="container mx-auto max-w-5xl">
          <SectionHeading
            title="Tudo o que você recebe hoje"
            subtitle="Por apenas R$17, você terá acesso imediato a um kit completo de ferramentas."
          />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5">
              <div className="bg-sky-100 p-3 rounded-xl"><FileText className="text-sky-700" /></div>
              <div>
                <h4 className="font-bold">PDF da Ficha Anamnese</h4>
                <p className="text-sm text-slate-500">Pronta para imprimir e usar imediatamente.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5">
              <div className="bg-sky-100 p-3 rounded-xl"><FileText className="text-sky-700" /></div>
              <div>
                <h4 className="font-bold">Arquivo Word Editável</h4>
                <p className="text-sm text-slate-500">Personalize com sua logo e ajuste como precisar.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5">
              <div className="bg-sky-100 p-3 rounded-xl"><Bot className="text-sky-700" /></div>
              <div>
                <h4 className="font-bold">Prompts de IA Estratégicos</h4>
                <p className="text-sm text-slate-500">Comandos para análise profunda de casos clínicos.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5">
              <div className="bg-sky-100 p-3 rounded-xl"><Video className="text-sky-700" /></div>
              <div>
                <h4 className="font-bold">Aula de Aplicação Prática</h4>
                <p className="text-sm text-slate-500">Passo a passo de como usar a ferramenta na prática.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5">
              <div className="bg-sky-100 p-3 rounded-xl"><Users className="text-sky-700" /></div>
              <div>
                <h4 className="font-bold">Aula de Aprofundamento</h4>
                <p className="text-sm text-slate-500">Técnicas para extrair o máximo das respostas.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5">
              <div className="bg-sky-100 p-3 rounded-xl"><BookOpen className="text-sky-700" /></div>
              <div>
                <h4 className="font-bold">Aula Bônus Integração TCC</h4>
                <p className="text-sm text-slate-500">Como unir a anamnese com a Terapia Cognitiva.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5 md:col-span-2 lg:col-span-1">
              <div className="bg-sky-100 p-3 rounded-xl"><FileText className="text-sky-700" /></div>
              <div>
                <h4 className="font-bold">PDF Guia Rápido</h4>
                <p className="text-sm text-slate-500">Material complementar para consulta ágil no dia a dia.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 px-4 bg-white border-y border-slate-200">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-serif mb-12">Ideal para profissionais que buscam excelência:</h2>
          <div className="flex flex-wrap justify-center gap-4 text-lg font-medium">
            {["Terapeutas", "Psicólogos", "Pastores", "Estudantes", "Conselheiros"].map((role, i) => (
              <span key={i} className="px-6 py-2 bg-slate-100 rounded-full text-slate-700">
                {role}
              </span>
            ))}
          </div>
          <p className="mt-12 text-slate-600 max-w-2xl mx-auto italic">
            "Para aqueles que querem elevar a qualidade das sessões, economizar tempo e oferecer atendimentos mais transformadores, conectando a luz de Cristo Jesus."
          </p>
        </div>
      </section>

      {/* Final Offer Section */}
      <section id="offer" className="py-24 px-4 bg-sky-50">
        <div className="container mx-auto max-w-lg text-center">
          <div className="bg-white p-12 rounded-3xl shadow-2xl border border-sky-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-amber-500 text-white px-6 py-1 font-bold text-sm transform rotate-45 translate-x-12 translate-y-4">
              OFERTA ÚNICA
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Seu acesso completo</h2>
            <div className="text-slate-500 text-lg">Total estimado acima de <span className="line-through">R$ 200,00</span></div>
            <div className="flex justify-center items-baseline gap-1 my-6">
              <span className="text-lg font-bold text-slate-600 mr-2">Hoje por apenas</span>
              <span className="text-2xl font-bold text-slate-900">R$</span>
              <span className="text-7xl font-extrabold text-sky-700 tracking-tighter">17</span>
              <span className="text-lg font-bold text-slate-400">,00</span>
            </div>

            <div className="space-y-4 mb-8 text-left max-w-xs mx-auto">
              <div className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span>Tudo o que você precisa para começar</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span>Acesso imediato e vitalício</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span>Garantia de 7 Dias - Risco Zero</span>
              </div>
            </div>

            <Button href={CHECKOUT_URL} className="w-full mb-6 py-6 text-xl">
              Quero Garantir Minha Anamnese Cristã por R$17
            </Button>

            <div className="flex flex-col items-center gap-4">
              <img
                src="https://tonyrobert.com.br/wp-content/uploads/2026/02/pagamento-seguro.png"
                alt="Pagamento Seguro"
                className="h-12 object-contain"
              />
              <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Compra 100% Segura</p>
            </div>
          </div>

          <p className="mt-8 text-slate-500 text-sm">
            Pare de improvisar e comece a atender com estrutura e profundidade hoje mesmo.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="text-sky-500 w-6 h-6" />
            <span className="text-white font-bold text-xl">Ferramenta Anamnese Cristã</span>
          </div>
          <p className="text-sm mb-8">
            Transformando o aconselhamento e a terapia através da luz de Cristo e da excelência técnica.
          </p>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs">© {new Date().getFullYear()} Todos os direitos reservados.</p>
            <div className="flex gap-6 text-xs font-medium">
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Suporte</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
