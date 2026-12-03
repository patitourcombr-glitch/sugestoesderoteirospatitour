import React from 'react';
import {
  ArrowLeft,
  MessageCircle,
  Scale,
  Smartphone,
  Calendar,
  ExternalLink,
  Play,
} from 'lucide-react';

interface TourJuridicoPageProps {
  onBack: () => void;
}

const TOP_COVER_IMAGE =
  'https://raw.githubusercontent.com/easybyzcreator/imagens/b4a81585ae7f9a4dd76131ed38cc7138dd9f7cb6/capa%20bsb%20-%20sugestao%20roteiro.png';

const ROTEIRO_STOPS = [
  {
    number: '01',
    title: 'Congresso Nacional',
    description:
      'Visita a gabinetes, comissões e espaços do Poder Legislativo.',
  },
  {
    number: '02',
    title: 'Supremo Tribunal Federal (STF)',
    description:
      'Acompanhamento de reunião do Pleno, observando ritos, linguagem e funcionamento da mais alta Corte do país.',
  },
  {
    number: '03',
    title: 'Tribunal Superior Eleitoral (TSE)',
    description:
      'Visita guiada e sessão, aproximando o grupo do papel da Justiça Eleitoral no processo democrático.',
  },
  {
    number: '04',
    title: 'Conselho Federal da OAB',
    description:
      'Visita guiada conectando os participantes à história e à prática da advocacia nacional.',
  },
  {
    number: '05',
    title: 'Palácio Itamaraty e Instituto Rio Branco',
    description:
      'Ampliação do olhar sobre a dimensão diplomática do Estado brasileiro e a formação na diplomacia.',
  },
  {
    number: '06',
    title: 'Brasília além dos edifícios do poder',
    description:
      'Praça dos Três Poderes, Panteão dos Heróis da Nação, Memorial JK, Catedral Metropolitana e Vila Planalto.',
  },
];

const TourJuridicoPage: React.FC<TourJuridicoPageProps> = ({ onBack }) => {
  const whatsappNumber = '5519997474575';

  const handleWhatsApp = (
    message: string = 'Olá Pati! Me interessei pela Jornada Jurídica Brasília e gostaria de mais informações.'
  ) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#f8fafc] pb-20 font-sans overflow-x-hidden">
      {/* Top Bar Navigation */}
      <div className="bg-white px-4 md:px-8 py-4 flex items-center justify-between border-b border-gray-200/80 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded text-white flex-shrink-0">
            <Scale size={18} />
          </div>
          <h1 className="text-primary font-bold text-xs md:text-sm uppercase tracking-wider whitespace-nowrap">
            Tour Jurídico - Brasília
          </h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-gray-500 hover:text-primary transition-colors text-xs font-bold uppercase whitespace-nowrap shrink-0 py-1.5 px-2"
        >
          <ArrowLeft size={14} />
          Voltar
        </button>
      </div>

      <div className="max-w-5xl mx-auto w-full px-4 md:px-6 pt-6 md:pt-10 space-y-12 md:space-y-16">
        {/* Imagem do Topo */}
        <section className="w-full">
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-xl bg-[#1a4d2e] border border-gray-200/70 min-h-[200px]">
            <img
              src={TOP_COVER_IMAGE}
              alt="Jornada Jurídica Brasília - PatiTour"
              referrerPolicy="no-referrer"
              className="w-full h-auto block object-cover"
            />
          </div>
        </section>

        {/* 1. Cabeçalho / Abertura da Página */}
        <section className="bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 p-6 md:p-12 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#f2913d]">
            <span>PatiTour</span>
            <span aria-hidden="true">·</span>
            <span>Universo Lúdico</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-display font-black text-[#1a4d2e] leading-[1.12] tracking-tight text-balance max-w-4xl">
            Jornada Jurídica Brasília: vivência institucional e acadêmica na capital federal
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-4xl">
            Um roteiro completo de{' '}
            <strong className="text-[#1a4d2e] font-bold">
              4 dias e 3 noites (saída no domingo e retorno na quarta-feira)
            </strong>
            , realizado em parceria entre a{' '}
            <strong className="text-[#1a4d2e] font-bold">PatiTour</strong> e a{' '}
            <strong className="text-[#1a4d2e] font-bold">Universo Lúdico</strong>, com a{' '}
            <strong className="text-[#1a4d2e] font-bold">sua Universidade</strong>, para aproximar estudantes e cursos de Direito do funcionamento real das instituições públicas e jurídicas do Brasil.
          </p>

          <div className="pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Duração do roteiro
              </p>
              <p className="text-sm md:text-base font-bold text-[#1a4d2e] mt-1 tabular-nums">
                4 dias e 3 noites
              </p>
              <p className="text-xs text-gray-500">Domingo a quarta-feira</p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Vagas por saída
              </p>
              <p className="text-sm md:text-base font-bold text-[#1a4d2e] mt-1 tabular-nums">
                30 a 40 participantes
              </p>
              <p className="text-xs text-gray-500">Grupo exclusivo</p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Antecedência ideal
              </p>
              <p className="text-sm md:text-base font-bold text-[#1a4d2e] mt-1 tabular-nums">
                8 meses antes
              </p>
              <p className="text-xs text-gray-500">Para reserva e pagamentos</p>
            </div>
          </div>
        </section>

        {/* 2. Por que Brasília faz sentido na formação jurídica */}
        <section className="space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#f2913d]">
              01. Propósito Acadêmico
            </p>
            <h3 className="text-2xl md:text-3xl font-display font-black text-[#1a4d2e] leading-tight text-balance">
              Por que Brasília faz sentido na formação jurídica
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Acompanhar de perto onde as leis são debatidas, onde o sistema de Justiça atua e como as instituições do Estado se articulam transforma o repertório construído em sala de aula em leitura concreta da realidade jurídica e política.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 md:p-8 flex flex-col justify-between space-y-3">
              <div className="space-y-3">
                <h4 className="text-lg font-bold text-[#1a4d2e]">
                  Para estudantes de Direito
                </h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Contato direto com ritos, espaços e dinâmicas das cortes superiores, do Legislativo e da advocacia nacional, ampliando a visão prática e o repertório acadêmico.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 md:p-8 flex flex-col justify-between space-y-3">
              <div className="space-y-3">
                <h4 className="text-lg font-bold text-[#1a4d2e]">
                  Para coordenadores de curso
                </h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Uma extensão acadêmica estruturada, segura e alinhada à formação universitária, com acompanhamento técnico e curadoria pedagógica do início ao fim.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Principais pontos do roteiro e o que você vai viver */}
        <section className="space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#f2913d]">
              02. Imersão na Capital
            </p>
            <h3 className="text-2xl md:text-3xl font-display font-black text-[#1a4d2e] leading-tight text-balance">
              Principais pontos do roteiro e o que você vai viver
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Nossos roteiros são completos, pensados para equilibrar imersão institucional e leitura crítica da cidade, de domingo a quarta-feira:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {ROTEIRO_STOPS.map((stop) => (
              <div
                key={stop.number}
                className="bg-white rounded-2xl border border-gray-200/80 p-6 flex flex-col space-y-2.5"
              >
                <span className="text-xs font-bold text-[#f2913d] tabular-nums">
                  {stop.number}.
                </span>
                <h4 className="text-base md:text-lg font-bold text-[#1a4d2e] leading-snug">
                  {stop.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {stop.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Como fazemos e o que está incluso */}
        <section className="bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 p-6 md:p-10 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#f2913d]">
              03. Estrutura Completa
            </p>
            <h3 className="text-2xl md:text-3xl font-display font-black text-[#1a4d2e] leading-tight text-balance">
              Como fazemos e o que está incluso
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              A operação é planejada para oferecer tranquilidade logística ao grupo e à coordenação do curso, reunindo estrutura completa de deslocamento, hospedagem, alimentação e equipe especializada:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-gray-100">
            <div className="space-y-2 pt-4">
              <h4 className="text-base font-bold text-[#1a4d2e]">
                Transporte e hospedagem
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Parte aérea (com bagagem de até 10 kg*), traslados, transporte em ônibus rodoviário em Brasília com água mineral e{' '}
                <strong className="text-[#1a4d2e] font-semibold">
                  3 noites no Bay Park Flat Hotel
                </strong>{' '}
                (acomodação em quarto quádruplo).
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h4 className="text-base font-bold text-[#1a4d2e]">
                Alimentação
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Cafés da manhã e almoços inclusos de segunda a quarta-feira (com jantares livres para escolha do participante).
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h4 className="text-base font-bold text-[#1a4d2e]">
                Acompanhamento e registro
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Educadores da Universo Lúdico com experiência em Brasília, guia local com Cadastur, seguro viagem e registro com story-maker / vídeo-maker.
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Franquia de bagagem de mão conforme regras da companhia aérea contratada.
          </p>
        </section>

        {/* 5. Diferencial exclusivo: Seu Guia Digital de Viagem (App) */}
        <section className="bg-[#1a4d2e] rounded-2xl md:rounded-3xl p-6 md:p-12 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#f4d03f]">
                04. Diferencial Exclusivo
              </p>
              <h3 className="text-2xl md:text-3xl font-display font-black leading-tight text-balance">
                Seu Guia Digital de Viagem (App)
              </h3>
              <p className="text-white/90 text-sm md:text-base leading-relaxed">
                Cada participante conta com um aplicativo exclusivo (PWA) para instalar no celular e acompanhar a viagem na palma da mão: roteiro dia a dia, orientações sobre trajes adequados para os órgãos e tribunais, checklist de mala e informações de aeroportos e voos.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="https://appjornadajuridicabsbsimulacao.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f4d03f] text-[#1a4d2e] font-black py-3.5 px-7 rounded-xl hover:bg-yellow-300 transition-colors inline-flex items-center justify-center gap-2.5 text-sm uppercase tracking-wider whitespace-nowrap shrink-0 shadow-lg"
              >
                <Smartphone size={18} />
                Experimente o App
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* 6. Vagas e antecedência ideal */}
        <section className="bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 p-6 md:p-10 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#f2913d]">
              05. Planejamento da Turma
            </p>
            <h3 className="text-2xl md:text-3xl font-display font-black text-[#1a4d2e] leading-tight text-balance">
              Vagas e antecedência ideal
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Para manter a qualidade da experiência e a viabilidade dos custos coletivos, cada saída segue parâmetros claros de organização:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="bg-[#f8fafc] rounded-xl border border-gray-200/70 p-6 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Quantidade de vagas
              </p>
              <p className="text-2xl font-display font-black text-[#1a4d2e] tabular-nums">
                30 a 40 participantes
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Mínimo de <strong className="text-[#1a4d2e]">30</strong> e máximo de{' '}
                <strong className="text-[#1a4d2e]">40 participantes</strong> por data.
              </p>
            </div>

            <div className="bg-[#f8fafc] rounded-xl border border-gray-200/70 p-6 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Antecedência recomendada
              </p>
              <p className="text-2xl font-display font-black text-[#1a4d2e] tabular-nums">
                Mínimo de 8 meses
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                O ideal é agendar e iniciar os pagamentos com{' '}
                <strong className="text-[#1a4d2e]">pelo menos 8 meses de antecedência</strong> em relação à data da viagem.
              </p>
            </div>
          </div>
        </section>

        {/* 7. Próximo passo para alunos e coordenações */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#f2913d]">
              06. Próximo Passo
            </p>
            <h3 className="text-2xl md:text-3xl font-display font-black text-[#1a4d2e] leading-tight text-balance">
              Próximo passo para alunos e coordenações
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <h4 className="text-lg font-bold text-[#1a4d2e]">
                  Se você é estudante
                </h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Fale com a coordenação do seu curso ou entre em contato com a nossa equipe para saber as próximas datas e como mobilizar a turma.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() =>
                    handleWhatsApp(
                      'Olá Pati! Sou estudante de Direito e gostaria de saber as próximas datas da Jornada Jurídica Brasília e como mobilizar minha turma.'
                    )
                  }
                  className="inline-flex items-center gap-2 bg-[#1a4d2e] text-white font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl hover:bg-primary-light transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle size={16} />
                  Consultar próximas datas
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <h4 className="text-lg font-bold text-[#1a4d2e]">
                  Se você é coordenador de curso
                </h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Esta página apresenta uma visão geral da proposta. Podemos agendar uma conversa rápida para apresentar o roteiro completo e alinhar o melhor período para a sua instituição.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() =>
                    window.open(
                      'https://agendeseuhorariocomapatitour.vercel.app/',
                      '_blank',
                      'noopener,noreferrer'
                    )
                  }
                  className="inline-flex items-center gap-2 bg-[#f2913d] text-white font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl hover:bg-[#d97c2e] transition-colors whitespace-nowrap shrink-0"
                >
                  <Calendar size={16} />
                  Agendar conversa rápida
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Vídeo da Viagem */}
        <section className="bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 p-6 md:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#f2913d]">
                07. Veja na Prática
              </p>
              <h3 className="text-2xl md:text-3xl font-display font-black text-[#1a4d2e] leading-tight text-balance">
                Conheça como é a dinâmica da viagem
              </h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                Assista ao vídeo para visualizar como funciona o roteiro, os deslocamentos e as experiências vividas durante a Jornada Jurídica Brasília.
              </p>
            </div>

            <a
              href="https://www.youtube.com/watch?v=viJEoar_6hQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1a4d2e] text-white font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl hover:bg-primary-light transition-colors whitespace-nowrap shrink-0 w-fit"
            >
              <Play size={15} />
              Abrir no YouTube
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-gray-200/80 shadow-md">
            <iframe
              src="https://www.youtube.com/embed/viJEoar_6hQ"
              title="Jornada Jurídica Brasília - Como funciona a viagem"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>

        {/* Botão Falar com Pati */}
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => handleWhatsApp()}
            className="flex items-center gap-3 bg-primary text-white font-black py-4 px-10 rounded-full shadow-2xl hover:bg-primary-light active:scale-95 transition-all hover:scale-105 uppercase tracking-wider text-sm whitespace-nowrap"
          >
            <MessageCircle size={20} />
            Falar com Pati
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourJuridicoPage;
