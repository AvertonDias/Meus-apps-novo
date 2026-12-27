'use client'

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PwaButton, PlayStoreButton, ApkDownloadButton } from '@/components/store-buttons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
  Coins, 
  FileText, 
  ShieldCheck, 
  BarChart3, 
  Smartphone, 
  Share2, 
  Lock, 
  Trash2, 
  CheckCircle2, 
  Building2, 
  Cloud, 
  Users, 
  CalendarCheck2, 
  FileCheck,
  ExternalLink,
  Printer,
  Sparkles
} from 'lucide-react';

const mainFeatures = [
  {
    icon: Coins,
    title: 'Registro de Donativos',
    description: 'Lançamento prático e intuitivo dos recibos e donativos recolhidos pelo servo das contas nas reuniões.',
    color: 'bg-amber-500/10 text-amber-500',
    tag: 'Lançamentos'
  },
  {
    icon: CalendarCheck2,
    title: 'Fechamento e Auditoria Trimestral',
    description: 'Ferramentas estruturadas para conciliação de contas e conferência rigorosa do secretário com os recibos.',
    color: 'bg-emerald-500/10 text-emerald-500',
    tag: 'Auditoria'
  },
  {
    icon: BarChart3,
    title: 'Gráficos Dinâmicos',
    description: 'Acompanhamento visual da evolução dos donativos da congregação em tempo real com relatórios estatísticos.',
    color: 'bg-purple-500/10 text-purple-500',
    tag: 'Estatísticas'
  },
  {
    icon: FileText,
    title: 'Relatórios em PDF Profissionais',
    description: 'Gere instantaneamente relatórios mensais e anuais formatados com opção de compartilhamento nativo via WhatsApp e e-mail.',
    color: 'bg-blue-500/10 text-blue-500',
    tag: 'Relatórios'
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e Privacidade (LGPD)',
    description: 'Termos de uso e política de privacidade transparentes. Proteção de dados e exclusão profunda da conta com eliminação total de registros.',
    color: 'bg-teal-500/10 text-teal-500',
    tag: 'LGPD'
  },
  {
    icon: Smartphone,
    title: 'Acesso Multiplataforma & Nuvem',
    description: 'Funciona perfeitamente em celulares, tablets e computadores como PWA, com suporte a login Google/E-mail e sincronização via Firebase Cloud.',
    color: 'bg-indigo-500/10 text-indigo-500',
    tag: 'PWA & Firebase'
  }
];

const lgpdFeatures = [
  {
    icon: Lock,
    title: 'Dados 100% Criptografados',
    description: 'Sua conta e registros ficam seguros com tecnologia de ponta Google Cloud Firestore.'
  },
  {
    icon: FileCheck,
    title: 'Termos e Privacidade Transparentes',
    description: 'Aceite de termos integrado e atualização contínua em conformidade com a LGPD.'
  },
  {
    icon: Trash2,
    title: 'Exclusão Profunda de Conta',
    description: 'Autonomia total para apagar permanentemente registros e dados da conta quando necessário.'
  }
];

const faqs = [
  {
    question: "Qual é o objetivo principal do Controle de Donativos?",
    answer: "O objetivo principal é ajudar o Secretário da Congregação a conferir com facilidade todos os recibos de donativos entregues pelo Servo de Contas, garantindo total transparência e agilidade durante a realização da auditoria trimestral."
  },
  {
    question: "Como funciona a geração de relatórios em PDF?",
    answer: "Com um clique, o sistema compila os lançamentos do mês ou do ano e gera um documento em PDF formatado profissionalmente, pronto para impressão ou compartilhamento direto pelo celular."
  },
  {
    question: "O app é seguro e atende à Lei Geral de Proteção de Dados (LGPD)?",
    answer: "Sim! Os registros pertencem estritamente ao titular autenticado. A plataforma disponibiliza políticas claras e recurso de 'Exclusão Profunda' que remove dados do banco permanentemente a pedido do usuário."
  },
  {
    question: "Preciso baixar nas lojas oficiais de aplicativos?",
    answer: "Não é necessário. Por ser um Progressive Web App (PWA), você pode acessar pelo navegador no celular ou computador e clicar em 'Adicionar à Tela Inicial' para instalá-lo instantaneamente."
  },
  {
    question: "Posso acessar pelo computador e pelo celular ao mesmo tempo?",
    answer: "Sim! Ao fazer login com sua Conta Google ou e-mail cadastrado, todas as suas informações são sincronizadas em tempo real pela nuvem."
  }
];

export default function ControleDonativosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <main className="flex-1">
        
        {/* HERO SECTION - Centered without Image */}
        <section className="relative min-h-[65vh] flex items-center justify-center overflow-hidden bg-[#0b1329] py-20">
          {/* Ambient Lighting Background */}
          <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[140px] animate-pulse" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[140px]" />

          <div className="container relative z-10 px-4 mx-auto max-w-5xl">
            <div className="flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex-1"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-semibold mb-6">
                  <Coins className="w-4 h-4 text-amber-400" />
                  Sistema de Conferência e Auditoria Financeira para Congregações
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
                  Controle de <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-400">Donativos</span> 🪙
                </h1>

                <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                  O <strong>Controle de Donativos</strong> é um aplicativo moderno e seguro, desenvolvido no formato <strong>PWA (Progressive Web App)</strong>, projetado especificamente para auxiliar secretários de congregações e irmãos designados no controle financeiro, conferência de recibos e preparação de auditorias trimestrais.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
                  <PwaButton href="https://controle-de-donativos.vercel.app/" className="shadow-amber-600/25 bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500" />
                  <PlayStoreButton href="#" /> <ApkDownloadButton href="https://github.com/AvertonDias/controle-de-donativos/releases/download/v1.0.6/controle-de-donativos-v1.0.6.apk" version="v1.0.6" />
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Conferência & Auditoria</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Relatórios PDF</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Conformidade LGPD</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Firebase Cloud</span>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="flex-1 relative hidden lg:flex justify-center"
              >
                <div className="relative group">
                  <div className="absolute -inset-3 bg-gradient-to-r from-amber-500 via-yellow-500 to-emerald-500 rounded-[3rem] blur-2xl opacity-30 group-hover:opacity-50 transition duration-1000 animate-pulse" />
                  <div className="relative bg-slate-900/90 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-white/10 shadow-2xl overflow-hidden flex flex-col items-center">
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      className="relative w-60 h-60 flex items-center justify-center p-2"
                    >
                      <Image 
                        src="/ControleDonativos/Icon.png" 
                        alt="Controle de Donativos Logo" 
                        width={240} 
                        height={240} 
                        className="drop-shadow-2xl rounded-2xl object-contain"
                        priority
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* RECURSOS E DESTAQUES */}
        <section id="features" className="w-full py-24 bg-slate-50 dark:bg-[#020617]">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-900 mb-3 inline-block">
                Recursos Principais
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                Tudo para a Gestão Financeira da Congregação
              </h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Desenvolvido sob medida para simplificar tarefas contábeis, gerar relatórios limpos e facilitar a auditoria.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {mainFeatures.map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  whileHover={{ y: -6 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="h-full border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 bg-white dark:bg-slate-900/60 flex flex-col justify-between">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${feature.color}`}>
                          <feature.icon className="h-6 w-6" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {feature.tag}
                        </span>
                      </div>
                      <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HIGHLIGHT: RELATÓRIOS & SEGURANÇA LGPD */}
        <section className="w-full py-20 bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
          <div className="container px-4 mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  Privacidade & Segurança em Primeiro Lugar
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Conformidade total com a LGPD e Controle do Usuário
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
                  Respeitamos a privacidade das informações da sua congregação. Todos os dados são armazenados de forma confidencial e protegida no Firebase (Google Cloud Firestore).
                </p>

                <div className="space-y-4 pt-2">
                  {lgpdFeatures.map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-start p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                      <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">{item.title}</h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CARD PREVIEW DE RELATÓRIO PDF */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
                      <Printer className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">Relatório Mensal em PDF</h4>
                      <span className="text-[10px] text-slate-400">Formato pronto para auditoria</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    PDF Válido
                  </span>
                </div>

                <div className="space-y-3 text-xs bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
                  <div className="flex justify-between text-slate-300 border-b border-slate-800/80 pb-2">
                    <span>Entradas do Mês (Donativos):</span>
                    <strong className="text-emerald-400 font-mono">R$ 2.450,00</strong>
                  </div>
                  <div className="flex justify-between text-slate-300 border-b border-slate-800/80 pb-2">
                    <span>Saídas e Despesas:</span>
                    <strong className="text-amber-400 font-mono">R$ 1.120,00</strong>
                  </div>
                  <div className="flex justify-between font-bold text-white pt-1">
                    <span>Saldo Final Conciliado:</span>
                    <strong className="text-blue-400 font-mono text-sm">R$ 1.330,00</strong>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs gap-2">
                    <Share2 className="w-3.5 h-3.5" />
                    Enviar no WhatsApp
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TECNOLOGIAS UTILIZADAS */}
        <section className="w-full py-20 bg-slate-900 text-white">
          <div className="container px-4 mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 inline-block mb-3">
                Arquitetura do Aplicativo
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Tecnologias Utilizadas</h2>
              <p className="mt-3 text-slate-400 text-base">Ecossistema moderno de alto desempenho e segurança</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold mb-4">
                  JS
                </div>
                <h4 className="font-bold text-lg mb-1">Next.js 15+</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Desenvolvido com React, TypeScript e App Router para navegação veloz.</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold mb-4">
                  CSS
                </div>
                <h4 className="font-bold text-lg mb-1">Tailwind CSS</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Design moderno, limpo, responsivo e adaptado para todos os tamanhos de tela.</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold mb-4">
                  🔥
                </div>
                <h4 className="font-bold text-lg mb-1">Firebase & Firestore</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Autenticação segura (Google e E-mail/Senha) e banco de dados em nuvem em tempo real.</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-4">
                  PDF
                </div>
                <h4 className="font-bold text-lg mb-1">jsPDF Engine</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Exportação de documentos contábeis em PDF de alta qualidade com layout profissional.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ PERGUNTAS FREQUENTES */}
        <section id="faq" className="w-full py-24 bg-slate-50 dark:bg-slate-900/30">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Perguntas Frequentes</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg">
                Tire suas dúvidas sobre o Controle de Donativos.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem value={`item-${index + 1}`} key={index} className="border border-slate-200 dark:border-slate-800 rounded-2xl px-6 bg-white dark:bg-slate-900/80 shadow-sm">
                    <AccordionTrigger className="text-base md:text-lg font-semibold hover:no-underline text-slate-900 dark:text-white">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 dark:text-slate-400 leading-relaxed pb-4 text-sm md:text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-24 bg-gradient-to-r from-amber-700 via-slate-900 to-emerald-800 text-white relative overflow-hidden">
          <div className="container px-4 mx-auto text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Organize a contabilidade e auditoria da sua congregação com facilidade!
            </h2>
            <p className="text-amber-100 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Prático, transparente e acessível em qualquer dispositivo.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button size="lg" asChild className="bg-white text-slate-950 hover:bg-slate-100 font-bold text-lg px-8 py-7 rounded-2xl shadow-2xl hover:scale-105 transition-all">
                <a href="https://controle-de-donativos.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Acessar Controle de Donativos
                  <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/80">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-300" /> Acesso Imediato</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-300" /> Celular, Tablet e PC</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-300" /> Suporte Ton Aplicativos</span>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
