'use client'

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, PanInfo } from 'framer-motion';
import { PwaButton, PlayStoreButton } from '@/components/store-buttons';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  MapPin, 
  Package, 
  ShoppingCart, 
  Route, 
  Smartphone, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  Layers, 
  BellRing, 
  Truck, 
  Store, 
  Droplet, 
  Wrench,
  ExternalLink,
  Navigation,
  Map
} from 'lucide-react';

const mapStyles = [
  { id: 'standard', name: 'Padrão (Colorido)', bg: 'from-blue-500/20 to-emerald-500/20', desc: 'Visualização urbana viva e destacada' },
  { id: 'classic', name: 'Clássico (OSM)', bg: 'from-amber-500/20 to-orange-500/20', desc: 'Mapa topográfico detalhado para navegação' },
  { id: 'light', name: 'Claro (Limpo)', bg: 'from-slate-200/40 to-slate-400/20', desc: 'Interface limpa focada nos pontos de entrega' },
  { id: 'dark', name: 'Escuro (Noturno)', bg: 'from-slate-900 to-indigo-950', desc: 'Ideal para entregas noturnas com menos fadiga' },
  { id: 'satellite', name: 'Satélite Puro', bg: 'from-emerald-950 to-teal-900', desc: 'Imagens aéreas de alta definição' },
  { id: 'hybrid', name: 'Satélite Híbrido', bg: 'from-blue-900 to-purple-950', desc: 'Google Tiles com nomes de vias sobrepostos' },
];

const features = [
  {
    icon: MapPin,
    title: 'Roteirização e Mapas Inteligentes',
    description: 'Navegue entre 6 estilos de mapas (Padrão, Clássico, Claro, Escuro, Satélite e Híbrido) e capture a localização exata do cliente via GPS com um único toque.',
    color: 'bg-blue-500/10 text-blue-500',
    tag: 'Mapas & GPS'
  },
  {
    icon: Package,
    title: 'Gestão de Estoque Dinâmica',
    description: 'Cadastre produtos com fotos, códigos de barra e preços. Receba alertas de estoque mínimo e acompanhe entradas e saídas em tempo real.',
    color: 'bg-emerald-500/10 text-emerald-500',
    tag: 'Inventário'
  },
  {
    icon: ShoppingCart,
    title: 'Venda Direta e PDV Ágil',
    description: 'Frente de caixa móvel rápido para efetuar vendas presenciais. O sistema calcula valores, gera faturamento e dá baixa automática no estoque.',
    color: 'bg-purple-500/10 text-purple-500',
    tag: 'PDV Móvel'
  },
  {
    icon: Route,
    title: 'Planejamento de Entregas',
    description: 'Agrupe clientes por região e trace rotas otimizadas com linhas de trajeto e cálculo de distância para economizar tempo e combustível.',
    color: 'bg-cyan-500/10 text-cyan-500',
    tag: 'Rotas Otimizadas'
  },
  {
    icon: Smartphone,
    title: 'PWA Pronto para Celular',
    description: 'Instale diretamente na tela inicial do seu Android, iPhone ou Computador. Funciona com velocidade de app nativo sem precisar de loja de aplicativos.',
    color: 'bg-amber-500/10 text-amber-500',
    tag: 'Multiplataforma'
  },
  {
    icon: ShieldCheck,
    title: 'Segurança & Alta Performance',
    description: 'Mapas de alta velocidade integrando Leaflet e Google Tiles, armazenamento seguro na nuvem e proteção contínua dos seus dados e faturamento.',
    color: 'bg-indigo-500/10 text-indigo-500',
    tag: 'Segurança'
  },
];

const targetAudience = [
  {
    icon: Droplet,
    title: 'Entregadores de Gás e Água',
    description: 'Monitore o estoque de vasilhames cheios e vazios e localize endereços de clientes com precisão no mapa.'
  },
  {
    icon: Truck,
    title: 'Distribuidores Locais',
    description: 'Ideal para distribuidoras de alimentos, bebidas e cosméticos organizarem a rotina das suas frotas de entrega.'
  },
  {
    icon: Store,
    title: 'E-commerce e Pequenos Comércios',
    description: 'Controle o inventário físico interno e faça a gestão independente das entregas locais da sua loja.'
  },
  {
    icon: Wrench,
    title: 'Prestadores de Serviços com Carga',
    description: 'Planeje itinerários de atendimento, rotas de entrega de peças e visitas técnicas otimizadas por bairro.'
  }
];

const faqs = [
  {
    question: "Como funciona a captura de GPS para novos clientes?",
    answer: "No cadastro do cliente, você pode simplesmente clicar no mapa para marcar a localização exata ou utilizar o botão 'Minha Localização'. O GPS do seu dispositivo captura automaticamente as coordenadas e salva no endereço do cliente."
  },
  {
    question: "O LogEstoque precisa ser baixado na Play Store ou App Store?",
    answer: "Não! Ele é um PWA (Progressive Web App). Basta abrir o link no seu navegador do celular ou computador e tocar em 'Adicionar à Tela Inicial'. Ele será instalado instantaneamente funcionando como um aplicativo nativo."
  },
  {
    question: "Como ocorre a baixa automática do estoque?",
    answer: "Toda vez que você realiza uma venda rápida no PDV ou agenda uma entrega concluída, o sistema desconta automaticamente a quantidade vendida dos produtos no seu inventário, mantendo o saldo sempre correto."
  },
  {
    question: "O aplicativo emite alerta quando o estoque está acabando?",
    answer: "Sim! Você define a quantidade mínima de segurança para cada item. Quando o saldo atinge esse limite, o aplicativo exibe um alerta de 'Estoque Baixo', evitando que você fique sem produto para entregar."
  },
  {
    question: "Posso mudar o estilo do mapa enquanto estou navegando?",
    answer: "Com certeza! Você pode alternar em tempo real entre o mapa claro, escuro para noite, satélite e o híbrido do Google com nomes de ruas e vias sobrepostos."
  }
];

export default function LogEstoquePage() {
  const [activeMapStyle, setActiveMapStyle] = useState('hybrid');

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <main className="flex-1">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden bg-[#0a0f24] py-20">
          {/* Efeitos de Fundo Glowing */}
          <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[140px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[140px]" />

          <div className="container relative z-10 px-4 mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6">
                  <Truck className="w-4 h-4 text-emerald-400" />
                  Controle de Estoque & Rotas de Entrega
                </div>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
                  Log<span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-400 to-cyan-300">Estoque</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-8 leading-relaxed">
                  A solução inteligente e integrada para gerenciar clientes, controlar o estoque de produtos e otimizar suas rotas de entrega em tempo real, direto do celular ou computador.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                  <PwaButton href="https://controle-de-clientes-sandy.vercel.app/" className="shadow-blue-600/25 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500" />
                  <PlayStoreButton href="#" />
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> GPS em Tempo Real</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> PDV Integrado</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Sem Instalação Complexa</span>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="flex-1 relative flex justify-center"
              >
                <div className="relative group">
                  <div className="absolute -inset-3 bg-gradient-to-r from-blue-600 via-emerald-500 to-cyan-500 rounded-[3rem] blur-2xl opacity-30 group-hover:opacity-50 transition duration-1000 animate-pulse" />
                  <div className="relative bg-slate-900/80 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-white/10 shadow-2xl overflow-hidden flex flex-col items-center">
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      className="relative w-64 h-64 flex items-center justify-center"
                    >
                      <Image 
                        src="/LogEstoque/LogEstque Ico.png" 
                        alt="Logotipo LogEstoque" 
                        width={240} 
                        height={240} 
                        className="drop-shadow-2xl object-contain rounded-2xl"
                        priority
                      />
                    </motion.div>
                    
                    <div className="mt-4 text-center">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Plataforma Ativa</span>
                      <h4 className="text-white font-bold text-lg mt-1">Gestão Completa na Sua Mão</h4>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* RECURSOS & DIFERENCIAIS */}
        <section id="features" className="w-full py-24 bg-slate-50 dark:bg-[#020617]">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900 mb-3 inline-block">
                Tecnologia Integrada
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                Principais Diferenciais do LogEstoque
              </h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Projetado para eliminar planilhas manuais e perdas de tempo. Unifique vendas, estoque e entregas em um único painel.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {features.map((feature, idx) => (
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

        {/* DEMONSTRAÇÃO INTERATIVA DOS ESTILOS DE MAPA */}
        <section className="w-full py-24 bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-semibold mb-3">
                <Map className="w-4 h-4" />
                Múltiplos Estilos de Mapa
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Navegação Visual para Qualquer Situação
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg">
                Escolha o modo de visualização perfeito para o seu ambiente e horário de trabalho.
              </p>
            </div>

            {/* Map Style Selector */}
            <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-4xl mx-auto">
              {mapStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setActiveMapStyle(style.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 border ${
                    activeMapStyle === style.id
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20 scale-105'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  {style.name}
                </button>
              ))}
            </div>

            {/* Map Style Interactive Canvas Preview */}
            <div className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-slate-900 p-8 min-h-[320px] flex flex-col justify-between">
              <div className={`absolute inset-0 bg-gradient-to-br ${mapStyles.find(m => m.id === activeMapStyle)?.bg} transition-all duration-700 opacity-80`} />

              {/* Decorative Map Vector Lines */}
              <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/30" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
                <path d="M 50 250 C 180 200, 300 280, 500 120 C 650 30, 750 200, 900 150" fill="none" stroke="#60A5FA" strokeWidth="6" strokeDasharray="8 8" />
              </svg>

              <div className="relative z-10 flex justify-between items-start">
                <div className="bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">Modo Selecionado</span>
                  <h4 className="text-white font-bold text-lg">{mapStyles.find(m => m.id === activeMapStyle)?.name}</h4>
                  <p className="text-xs text-slate-300 mt-0.5">{mapStyles.find(m => m.id === activeMapStyle)?.desc}</p>
                </div>

                <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 animate-spin" />
                  GPS Ativo
                </div>
              </div>

              {/* Mock Map Pin Markers */}
              <div className="relative z-10 my-8 flex flex-wrap justify-around items-center gap-6">
                <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-200 dark:border-slate-700 animate-bounce">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-xs">
                    1
                  </div>
                  <div>
                    <span className="text-xs font-bold block text-slate-900 dark:text-white">Cliente: Distribuidora Central</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Entrega: 10 Caixas • 1.2 km</span>
                  </div>
                </div>

                <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-200 dark:border-slate-700">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                    2
                  </div>
                  <div>
                    <span className="text-xs font-bold block text-slate-900 dark:text-white">Cliente: Mercado São José</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Entrega: 5 Galões • 2.8 km</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 text-center text-xs text-slate-300 bg-slate-950/60 backdrop-blur-md py-2 px-4 rounded-xl max-w-md mx-auto">
                📍 Clique na tela do mapa para marcar pontos ou ative <strong className="text-emerald-400">"Minha Localização"</strong> para usar o GPS.
              </div>
            </div>
          </div>
        </section>

        {/* PARA QUEM É ESTE APLICATIVO */}
        <section className="w-full py-24 bg-slate-50 dark:bg-slate-900/40">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-900 mb-3 inline-block">
                Público-Alvo
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Para Quem foi Projetado o LogEstoque?
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg">
                Adaptável a diversos segmentos comerciais e logísticos de entrega rápida.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
              {targetAudience.map((item, idx) => (
                <Card key={idx} className="border-none shadow-md bg-white dark:bg-slate-900/80 p-6 flex flex-col justify-between hover:scale-[1.02] transition-transform">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ PERGUNTAS FREQUENTES */}
        <section id="faq" className="w-full py-24 bg-white dark:bg-slate-950">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Perguntas Frequentes</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg">
                Tudo o que você precisa saber sobre o LogEstoque.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem value={`item-${index + 1}`} key={index} className="border border-slate-200 dark:border-slate-800 rounded-2xl px-6 bg-slate-50/50 dark:bg-slate-900/50 shadow-sm">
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
        <section className="py-24 bg-gradient-to-r from-blue-700 via-indigo-700 to-emerald-600 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
          <div className="container px-4 mx-auto text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Simplifique sua logística e impulsione suas vendas hoje mesmo!
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Sem burocracias ou custos escondidos. Comece a gerenciar seu estoque e rotas direto no seu navegador.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button size="lg" asChild className="bg-white text-blue-700 hover:bg-slate-100 font-bold text-lg px-8 py-7 rounded-2xl shadow-2xl hover:scale-105 transition-all">
                <a href="https://controle-de-clientes-sandy.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Acessar LogEstoque Agora
                  <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/80">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> Acesso Imediato</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> Pronto para Celular e PC</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> Suporte Integrado</span>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
