'use client'

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PwaButton, PlayStoreButton, ApkDownloadButton } from '@/components/store-buttons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { 
  BarChart2, BotMessageSquare, UserPlus, Route, ListChecks, 
  KeyRound, Sparkles, CheckCircle2, Play
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const features = [
  {
    icon: UserPlus,
    title: 'Gestão de Acessos',
    description: 'Aprovação de novos usuários com um clique e definição de perfis para manter a segurança.',
    color: 'bg-purple-500/10 text-purple-500'
  },
  {
    icon: Route,
    title: 'Territórios Flexíveis',
    description: 'Organize quadras urbanas ou use diários de bordo para áreas rurais com facilidade.',
    color: 'bg-indigo-500/10 text-indigo-500'
  },
  {
    icon: ListChecks,
    title: 'Progresso em Tempo Real',
    description: 'Sincronização instantânea: quando uma casa é marcada, todos veem a atualização.',
    color: 'bg-blue-500/10 text-blue-500'
  },
  {
    icon: BotMessageSquare,
    title: 'Relatórios S-13',
    description: 'Gere relatórios baseados na atividade real do campo.',
    color: 'bg-violet-500/10 text-violet-500'
  },
  {
    icon: BarChart2,
    title: 'Estatísticas Avançadas',
    description: 'Visão clara da cobertura de territórios e tempo médio de trabalho para planejamento.',
    color: 'bg-fuchsia-500/10 text-fuchsia-500'
  },
  {
    icon: KeyRound,
    title: 'Perfis de Acesso',
    description: '5 níveis de permissão garantem que cada usuário acesse apenas o que sua função exige.',
    color: 'bg-cyan-500/10 text-cyan-500'
  },
];

const faqs = [
    {
        question: "Como um publicador solicita o acesso?",
        answer: "Na tela de login, clique em 'Solicite seu acesso aqui', preencha seus dados e o número da sua congregação. Um dirigente de campo aprovará sua entrada."
    },
    {
        question: "O aplicativo funciona offline?",
        answer: "Sim, com certeza! O aplicativo foi feito para funcionar mesmo quando você está sem internet. Pode fazer suas anotações normalmente e, assim que o celular encontrar um sinal, tudo será atualizado para a equipe automaticamente."
    },
    {
        question: "É seguro usar este aplicativo?",
        answer: "Sim, a segurança é prioridade. O acesso é restrito e controlled por administradores locais, protegendo as informações da congregação."
    },
    {
        question: "Como funciona a geração de relatórios?",
        answer: "O sistema compila os dados de fechamento de território e gera o arquivo S-13 pronto para conferência, economizando horas de trabalho manual."
    }
];

const videos = [
  {
    id: 'video-1',
    videoId: 'qyOk9Q9vIhc',
    title: '1 - Como se cadastrar',
    embedUrl: 'https://www.youtube.com/embed/qyOk9Q9vIhc',
  },
  {
    id: 'video-2',
    videoId: '9uWqWaFMDjY',
    title: '2 - Como cadastrar uma nova congregação',
    embedUrl: 'https://www.youtube.com/embed/9uWqWaFMDjY',
  },
  {
    id: 'video-3',
    videoId: '9SM5oP5qmcc',
    title: '3 - Add, editar, excluir e reordenar número',
    embedUrl: 'https://www.youtube.com/embed/9SM5oP5qmcc',
  },
  {
    id: 'video-4',
    videoId: '8KR6XVokh8o',
    title: '4 - Aceitar usuário pendente',
    embedUrl: 'https://www.youtube.com/embed/8KR6XVokh8o',
  },
  {
    id: 'video-5',
    videoId: '6BDJDUNeeec',
    title: '5 - Compartilhar app De Casa em Casa',
    embedUrl: 'https://www.youtube.com/embed/6BDJDUNeeec',
  },
];

export default function DeCasaEmCasaPage() {
  const [api, setApi] = useState<CarouselApi>();
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  useEffect(() => {
    if (!api) return;

    api.on("select", () => {
      setPlayingVideoId(null);
    });
  }, [api]);

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <main className="flex-1">
        
        {/* HERO SECTION MODERNIZADA */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#0f0720] py-20">
          {/* Efeitos de Luz de Fundo */}
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
          
          <div className="container relative z-10 px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4" />
                  Territórios Inteligentes
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
                  De Casa <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-violet-300">
                    em Casa
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-10 leading-relaxed">
                  A ferramenta definitiva para organizar territórios, acompanhar o progresso em tempo real e otimizar o trabalho de campo da sua congregação.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <PwaButton href="https://de-casa-em-casa.vercel.app/" className="shadow-purple-600/20" />
                  <PlayStoreButton href="#" />                 <ApkDownloadButton href="https://github.com/AvertonDias/De-Casa-em-Casa/releases/download/v1.0.10/de-casa-em-casa-v1.0.10.apk" version="v1.0.10" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="flex-1 relative hidden lg:flex justify-center"
              >
                 <div className="relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition duration-1000 animate-pulse" />
                    <div className="relative bg-slate-900/60 backdrop-blur-2xl rounded-[3rem] p-12 border border-white/10 shadow-2xl overflow-hidden">
                       <motion.div 
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <Image 
                            src="/DeCasaEmCasa/De casa em casa ico.png" 
                            alt="Logotipo De Casa em Casa" 
                            width={300} 
                            height={300} 
                            className="drop-shadow-2xl rounded-2xl object-contain"
                          />
                        </motion.div>
                    </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURES COM CARDS REFINADOS */}
        <section id="features" className="w-full py-24 bg-slate-50 dark:bg-[#020617]">
            <div className="container px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Uma Ferramenta Completa</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Desenvolvido para atender às necessidades reais do trabalho de campo, do dirigente ao publicador.
                    </p>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                    {features.map((feature, idx) => (
                        <motion.div
                          key={feature.title}
                          whileHover={{ y: -5 }}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.2 }}
                        >
                          <Card className="h-full border-none shadow-md hover:shadow-xl transition-all dark:bg-slate-900/50">
                              <CardHeader>
                                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${feature.color}`}>
                                    <feature.icon className="h-6 w-6" />
                                  </div>
                                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                              </CardHeader>
                              <CardContent>
                                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                              </CardContent>
                          </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* GALERIA COM VÍDEOS DEMONSTRATIVOS */}
        <section id="gallery" className="w-full py-20 md:py-24 border-y border-slate-100 dark:border-slate-800">
             <div className="container px-4">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight italic">Demonstrações em Vídeo</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground text-center">
                        Assista aos vídeos curtos e veja o aplicativo em ação. <span className="font-medium text-purple-600 dark:text-purple-400 block sm:inline">Deslize para o lado 👈 👉 para navegar e toque para reproduzir!</span>
                    </p>
                </div>

                <div className="flex flex-col items-center justify-center">
                    <Carousel setApi={setApi} opts={{ loop: true }} className="w-full max-w-5xl">
                        <CarouselContent className="-ml-2 md:-ml-4">
                        {videos.map((video) => (
                            <CarouselItem key={video.id} className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 select-none">
                                <div className="flex flex-col items-center p-2">
                                    <div className="relative w-full max-w-[280px] sm:max-w-none aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-black group transition-all duration-300 hover:shadow-purple-500/20">
                                        {playingVideoId === video.id ? (
                                            <iframe
                                                src={`${video.embedUrl}?autoplay=1`}
                                                title={video.title}
                                                className="w-full h-full border-0 rounded-3xl"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                allowFullScreen
                                            />
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => setPlayingVideoId(video.id)}
                                                className="relative w-full h-full group/btn text-left focus:outline-none cursor-pointer"
                                                aria-label={`Assistir ${video.title}`}
                                            >
                                                {/* Capa HD do vídeo */}
                                                <img
                                                    src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                                                    alt={video.title}
                                                    className="w-full h-full object-cover rounded-3xl transition-transform duration-500 group-hover/btn:scale-105"
                                                    loading="lazy"
                                                />
                                                {/* Gradiente e Botão Play */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 group-hover/btn:from-black/60 transition-colors rounded-3xl flex flex-col items-center justify-center p-4 text-center">
                                                    <div className="w-16 h-16 rounded-full bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center shadow-xl group-hover/btn:scale-110 transition-transform mb-3">
                                                        <Play className="w-7 h-7 fill-white ml-1" />
                                                    </div>
                                                    <span className="text-xs font-semibold text-white/90 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
                                                        Toque para reproduzir
                                                    </span>
                                                </div>
                                            </button>
                                        )}
                                    </div>
                                    <span className="mt-3 text-sm font-semibold text-center text-slate-800 dark:text-slate-200 line-clamp-2 px-1 min-h-[2.5rem] flex items-center justify-center">
                                        {video.title}
                                    </span>
                                </div>
                            </CarouselItem>
                        ))}
                        </CarouselContent>
                        <CarouselPrevious className="hidden md:flex -left-12" />
                        <CarouselNext className="hidden md:flex -right-12" />
                    </Carousel>
                </div>
            </div>
        </section>
        
        {/* FAQ REFINADO */}
        <section id="faq" className="w-full py-24 bg-slate-50 dark:bg-slate-950/50">
            <div className="container px-4">
                 <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Perguntas Frequentes</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Dúvidas comuns sobre o uso da plataforma.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto">
                  <Accordion type="single" collapsible className="space-y-4">
                      {faqs.map((faq, index) =>(
                          <AccordionItem value={`item-${index+1}`} key={index} className="border rounded-xl px-6 bg-white dark:bg-slate-900 shadow-sm">
                              <AccordionTrigger className="text-base md:text-lg font-semibold hover:no-underline">
                                {faq.question}
                              </AccordionTrigger>
                              <AccordionContent className="text-slate-600 dark:text-slate-400 leading-relaxed pb-4">
                                {faq.answer}
                              </AccordionContent>
                          </AccordionItem>
                      ))}
                  </Accordion>
                </div>
            </div>
        </section>

        {/* NOVA SEÇÃO: CTA FINAL */}
        <section className="py-24 bg-purple-600">
          <div className="container px-4 text-center">
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
               Pronto para organizar sua congregação?
             </h2>
             <p className="text-purple-100 text-lg max-w-2xl mx-auto mb-12">
               Junte-se a centenas de usuários que já otimizaram o trabalho de campo com eficiência e tecnologia.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Button size="lg" asChild className="bg-white text-purple-600 hover:bg-purple-50 text-lg px-8 py-7 rounded-2xl shadow-xl">
                  <Link href="https://de-casa-em-casa.vercel.app/nova-congregacao">
                    Criar Conta Grátis
                  </Link>
                </Button>
                <div className="flex items-center justify-center gap-4 text-white/80">
                  <div className="flex items-center gap-1"><CheckCircle2 className="w-5 h-5" /> Sem custos</div>
                  <div className="flex items-center gap-1"><CheckCircle2 className="w-5 h-5" /> Online/Offline</div>
                </div>
             </div>
          </div>
        </section>

      </main>
    </div>
  );
}
