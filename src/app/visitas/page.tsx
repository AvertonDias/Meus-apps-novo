'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PwaButton, PlayStoreButton } from '@/components/store-buttons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, Calendar, FileText, ShieldCheck, Smartphone, CheckCircle2, 
  ArrowRight, HeartHandshake, BellRing, Database
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Cadastro e Organização de Pessoas',
    description: 'Ficha completa contendo nome, endereço, telefone, observações e atribuição a grupos personalizados com filtros e busca rápida.',
    color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    tag: 'Cadastros'
  },
  {
    icon: BellRing,
    title: 'Alertas Visuais de Recência',
    description: 'Identificação imediata por cores: 🟢 Recente (até 30 dias), 🟡 Atenção (31 a 90 dias) e 🔴 Urgente/Crítico (acima de 90 dias sem visita).',
    color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    tag: 'Prioridades'
  },
  {
    icon: Calendar,
    title: 'Histórico de Visitas',
    description: 'Acompanhamento cronológico detalhado de todas as visitas realizadas para cada pessoa, incluindo datas, status e notas específicas.',
    color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    tag: 'Acompanhamento'
  },
  {
    icon: FileText,
    title: 'Relatórios em PDF & Importação',
    description: 'Geração instantânea de relatórios formatados para impressão ou compartilhamento, com facilidade para carregar listas existentes.',
    color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    tag: 'Relatórios'
  },
  {
    icon: ShieldCheck,
    title: 'Privacidad e Segurança',
    description: 'Dados confidenciais protegidos com total conformidade e sincronização segura em nuvem.',
    color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
    tag: 'Segurança'
  },
  {
    icon: Smartphone,
    title: 'PWA & Multiplataforma',
    description: 'Funciona perfeitamente como aplicativo instalado na tela inicial do celular ou tablet, além de computadores.',
    color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    tag: 'Multiplataforma'
  }
];

const faqs = [
  {
    question: "O que é o aplicativo Visitas?",
    answer: "É uma ferramenta web moderna e responsiva desenvolvida para otimizar o planejamento, acompanhamento e registro de visitas a pessoas e grupos com foco em clareza, praticidade e privacidade."
  },
  {
    question: "Como funcionam os alertas de recência?",
    answer: "O sistema categoriza automaticamente as pessoas por cores com base nos dias desde a última visita: verde para visitas recentes (até 30 dias), amarelo para atenção moderada (31 a 90 dias) e vermelho para situações que exigem atenção prioritária (acima de 90 dias)."
  },
  {
    question: "Posso instalar no celular?",
    answer: "Sim! Como Progressive Web App (PWA), você pode adicioná-lo diretamente à tela inicial do seu smartphone ou acessá-lo pelo navegador de qualquer dispositivo."
  }
];

export default function VisitasPage() {
  const logo = PlaceHolderImages.find(img => img.id === 'banner-visitas');

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <main className="flex-1">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-amber-950 py-20 text-white">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[120px] pointer-events-none" />

          <div className="container relative z-10 px-4 mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold mb-6">
                  <HeartHandshake className="w-4 h-4 text-emerald-400" />
                  Gerenciador Inteligente de Visitas
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                  Visitas — <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 via-yellow-400 to-amber-400">Cuidado & Atenção</span>
                </h1>

                <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-8 leading-relaxed mx-auto lg:mx-0">
                  O <strong>Visitas</strong> é uma ferramenta web moderna desenvolvida para otimizar o planejamento, acompanhamento e registro de visitas a pessoas e grupos com total clareza e privacidade.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                  <PwaButton href="https://pessoas-para-visitar.vercel.app/" className="shadow-emerald-600/25 bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-500 hover:to-amber-500" />
                  <PlayStoreButton href="#" />
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Alertas de Recência</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Relatórios PDF</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Sincronização Cloud</span>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="flex-1 relative flex justify-center"
              >
                <div className="relative group">
                  <div className="absolute -inset-3 bg-gradient-to-r from-emerald-500 via-amber-500 to-yellow-500 rounded-[3rem] blur-2xl opacity-30 group-hover:opacity-50 transition duration-1000 animate-pulse" />
                  <div className="relative bg-slate-900/90 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-white/10 shadow-2xl overflow-hidden flex flex-col items-center">
                    {logo && (
                      <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-64 h-64 flex items-center justify-center p-2"
                      >
                        <Image 
                          src={logo.imageUrl} 
                          alt="Visitas Logo" 
                          width={240} 
                          height={240} 
                          className="drop-shadow-2xl rounded-2xl object-cover"
                          priority
                        />
                      </motion.div>
                    )}
                    
                    <div className="mt-4 text-center">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">PWA & Mobile Ready</span>
                      <h4 className="text-white font-bold text-lg mt-1">Planejamento & Acompanhamento</h4>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section className="w-full py-24 bg-slate-50 dark:bg-slate-900/30">
          <div className="container px-4 mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 inline-block mb-3">
                Recursos Principais
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                Tudo o que você precisa para o cuidado pastoral
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Ferramentas pensadas para facilitar a rotina de visitas, manter o histórico organizado e priorizar quem mais precisa.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all bg-white dark:bg-slate-900">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.color}`}>
                          <feature.icon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {feature.tag}
                        </span>
                      </div>
                      <CardTitle className="text-xl font-bold text-slate-900 dark:text-white">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="w-full py-24 bg-white dark:bg-slate-950">
          <div className="container px-4 mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Dúvidas Frequentes
              </h2>
              <p className="mt-2 text-muted-foreground">
                Tudo o que você precisa saber sobre o aplicativo Visitas.
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{faq.question}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 bg-gradient-to-r from-emerald-900 to-amber-900 text-white text-center">
          <div className="container px-4 mx-auto max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Otimize seu cuidado e organização hoje mesmo.
            </h2>
            <p className="text-emerald-100 text-lg max-w-2xl mx-auto mb-10">
              Acesse a ferramenta de forma rápida e segura diretamente pelo seu navegador ou instalando como PWA.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild className="bg-white text-emerald-900 hover:bg-emerald-50 font-bold px-8 py-6 rounded-2xl shadow-xl">
                <Link href="https://pessoas-para-visitar.vercel.app/" target="_blank" rel="noopener noreferrer">
                  Acessar Visitas Agora <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
