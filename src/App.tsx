/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Heart, 
  Flower2, 
  User, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Instagram, 
  Youtube,
  MessageCircle,
  Sparkles,
  TreeDeciduous,
  Moon,
  Users
} from 'lucide-react';
import { useState, ReactNode } from 'react';

// --- Components ---

const Button = ({ children, className = '', variant = 'primary', ...props }: any) => {
  const variants: any = {
    primary: 'bg-terracota text-white hover:bg-gold tracking-widest uppercase text-xs',
    cta: 'bg-gold hover:bg-[#c4a030] text-charcoal tracking-widest uppercase text-sm',
    secondary: 'border border-sage/30 text-sage hover:bg-sage hover:text-white tracking-widest uppercase text-xs',
    ghost: 'text-sage hover:underline'
  };

  return (
    <button 
      className={`px-10 py-4 rounded-full font-sans font-bold shadow-artistic transition-all duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const SectionTitle = ({ children, subtitle, light = false }: { children: ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16 px-4">
    <motion.p 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`tracking-artistic mb-4 ${light ? 'text-gold' : 'text-sage'}`}
    >
      {subtitle}
    </motion.p>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-5xl md:text-6xl font-bold italic mb-6 leading-tight ${light ? 'text-white' : 'text-terracota'}`}
    >
      {children}
    </motion.h2>
    <div className={`h-[1px] w-32 mx-auto rounded-full ${light ? 'bg-gold/40' : 'bg-terracota/20'}`} />
  </div>
);

const Card = ({ title, text, icon: Icon, delay = 0 }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-white/40 backdrop-blur-sm p-10 rounded-artistic border border-white/60 shadow-artistic hover:shadow-gold/10 transition-shadow group"
  >
    <div className="bg-cream w-14 h-14 rounded-full flex items-center justify-center mb-8 border border-terracota/10 group-hover:bg-terracota/10 transition-colors">
      <Icon className="text-terracota w-7 h-7" />
    </div>
    <h3 className="text-2xl font-bold mb-4 text-charcoal">{title}</h3>
    <p className="text-charcoal/70 leading-relaxed font-body text-sm">{text}</p>
  </motion.div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string, key?: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-sage/20 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className={`text-xl font-bold transition-colors ${isOpen ? 'text-terracota' : 'text-charcoal group-hover:text-terracota'}`}>
          {question}
        </span>
        {isOpen ? <ChevronUp className="text-terracota" /> : <ChevronDown className="text-sage" />}
      </button>
      {isOpen && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="mt-4 text-charcoal/70 leading-relaxed overflow-hidden"
        >
          {answer}
        </motion.div>
      )}
    </div>
  );
};

// --- Sections ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-rose selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
        {/* Background Image with 60% transparency (40% opacity) */}
        <div 
          className="absolute inset-0 z-0 opacity-40 grayscale-[20%]"
          style={{ 
            backgroundImage: `url('https://lh3.googleusercontent.com/d/1K8A2dLuIwz9nQLY2mj010mUQTBhHW_Aa')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        {/* Decorative elements from theme */}
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full border border-terracota/10" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-sage/5" />
        <div className="absolute top-1/2 left-0 w-48 h-[1px] bg-terracota/20" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="tracking-artistic text-sage mb-8">30 dias de reconexão ancestral</p>
            <h1 className="text-7xl md:text-9xl font-bold text-terracota mb-8 tracking-tight leading-[0.8] italic">
              Mulher <br /><span className="text-gold italic pl-4">Raiz</span>
            </h1>
            <p className="text-2xl md:text-3xl font-serif text-charcoal italic leading-relaxed max-w-2xl mx-auto mb-12 opacity-80">
              "Volte para casa. Cure suas feridas. <br /> Floresça como uma mulher inteira."
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Button 
                variant="cta"
                onClick={() => document.getElementById('investment')?.scrollIntoView({ behavior: 'smooth' })}
                className="scale-110"
              >
                Começar Meu Desafio Agora
              </Button>
            </div>

            <div className="mt-20 flex items-center justify-center gap-8 text-[10px] uppercase tracking-[0.3em] text-charcoal/30">
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-terracota" /> Cura Profunda</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sage" /> Retorno ao Lar</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold" /> Florescimento</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PROPOSTA DE VALOR */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="O caminho de volta para sua essência">
            Por Que Este Desafio?
          </SectionTitle>
          <div className="grid md:grid-cols-3 gap-8">
            <Card 
              icon={Heart}
              title="Reconexão Genuína"
              text="Volte para seu corpo, seu coração, sua linhagem feminina. Não é mais negação, é retorno consciente às suas bases."
              delay={0.1}
            />
            <Card 
              icon={Sparkles}
              title="Cura Ancestral"
              text="Cure feridas profundas, perdoe o que precisa ser perdoado, liberte-se do peso geracional que você ainda carrega."
              delay={0.2}
            />
            <Card 
              icon={Flower2}
              title="Amor Próprio"
              text="Aprenda a cuidar de si mesma com a ternura que você merece. Ser forte é também permitir-se ser macia e real."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* 3. PROBLEMA & SOLUÇÃO */}
      <section className="flex flex-col lg:flex-row overflow-hidden">
        <div className="lg:w-1/2 bg-charcoal text-white p-12 md:p-24 flex flex-col justify-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold mb-8 text-rose">Você Se Reconhece Aqui?</h2>
            <ul className="space-y-6">
              {[
                "Vive negando seu feminino para ser 'forte'",
                "Carrega o peso de tudo sozinha o tempo todo",
                "Sente-se adoecida, cansada e com um vazio inexplicável",
                "Ignora seu corpo e seus ciclos naturais",
                "Não sabe como cuidar de si mesma com real amor",
                "Sente falta de conexão com sua história e linhagem"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-lg text-cream/70">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-rose shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <div className="lg:w-1/2 bg-cream p-12 md:p-24 flex flex-col justify-center border-l-8 border-gold">
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold mb-8 text-terracota">O Desafio Mulher Raiz Oferece</h2>
            <ul className="space-y-6">
              {[
                "30 dias de práticas diárias transformadoras",
                "Reconexão profunda com seu sagrado feminino",
                "Cura guiada para velhas feridas e padrões",
                "Aprendizado de autocuidado e limites saudáveis",
                "Comunidade acolhedora de mulheres na mesma jornada",
                "Ferramentas práticas para levar por toda a vida"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-lg text-charcoal/80">
                  <CheckCircle2 className="mt-1 text-sage shrink-0" size={24} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 4. O QUE VOCÊ VAI APRENDER */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose/5 rounded-full blur-3xl -z-10" />
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Pilares da sua jornada de florescimento">
            O Que Você Vai Aprender
          </SectionTitle>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { title: "LINHAGEM FEMININA", desc: "Reconheça a força ancestral que corre em suas veias. Conecte-se com as mulheres que vieram antes de você.", color: "bg-terracota/10 border-terracota" },
              { title: "CURA MATERNA", desc: "Cure feridas relacionadas à maternidade, ao cuidado primário e à relação com sua mãe e suas mães ancestrais.", color: "bg-sage/10 border-sage" },
              { title: "CICLOS NATURAIS", desc: "Aprenda a viver em harmonia com seus ciclos menstruais, emocionais e energéticos da natureza.", color: "bg-gold/10 border-gold" },
              { title: "CORPO SAGRADO", desc: "Resgate a sacralidade do seu corpo físico. Amar-se profundamente como um ato de revolução espiritual.", color: "bg-rose/10 border-rose" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-artistic border-2 hover:shadow-lg transition-all ${item.color}`}
              >
                <h3 className="text-xl font-bold mb-4 tracking-wider uppercase italic">{item.title}</h3>
                <p className="text-charcoal/70 leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ESTRUTURA DO DESAFIO */}
      <section className="py-32 bg-charcoal text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-cream to-transparent opacity-5" />
        <div className="container mx-auto px-4">
          <SectionTitle light subtitle="Cada fase um despertar">
            A Jornada de 30 Dias
          </SectionTitle>
          
          <div className="max-w-4xl mx-auto relative mt-20">
            <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-[1px] bg-gold/20 -translate-x-1/2" />
            
            {[
              { id: "01", week: "SEMANA 1", title: "DESPERTAR", color: "bg-terracota", text: "text-terracota", desc: "Reconheça onde você se abandonou e desperte sua consciência primordial." },
              { id: "02", week: "SEMANA 2", title: "CURA", color: "bg-sage", text: "text-sage", desc: "Mergulho profundo em feridas ancestrais e libertação emocional guiada." },
              { id: "03", week: "SEMANA 3", title: "INTEGRAÇÃO", color: "bg-gold", text: "text-gold", desc: "Integre todo o aprendizado e reconheça sua nova força vital renovada." },
              { id: "04", week: "SEMANA 4", title: "FLORESCER", color: "bg-rose", text: "text-rose", desc: "Celebre sua transformação e ancore seu novo 'eu raiz' no mundo presente." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative mb-16 md:flex items-center gap-12 group ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={`hidden md:block w-1/2 ${i % 2 === 0 ? 'text-left' : 'text-right'}`}>
                  <h4 className={`text-4xl font-bold opacity-20 ${item.text}`}>{item.week.split(' ')[1]}</h4>
                </div>
                
                <div className={`absolute left-[20px] md:left-1/2 w-10 h-10 rounded-full ${item.color} flex items-center justify-center text-white text-xs font-bold z-10 -translate-x-1/2`} />
                
                <div className="ml-16 md:ml-0 md:w-1/2 p-10 rounded-artistic bg-black/20 border border-white/10 hover:border-white/20 transition-all">
                  <span className={`tracking-artistic text-[10px] mb-2 block ${item.text}`}>{item.week}</span>
                  <h3 className="text-2xl font-bold mb-4 italic">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BENEFÍCIOS TRANSFORMADORES */}
      <section className="py-24 bg-cream overflow-hidden relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <SectionTitle subtitle="O que espera por você do outro lado">
                Resultados Que Transformam
              </SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Reconexão profunda com seu corpo",
                  "Libertação de culpa e vergonha",
                  "Amor próprio inabalável",
                  "Práticas diárias de cuidado",
                  "Harmonia com seus ciclos",
                  "Força feminina enraizada",
                  "Comunidade de irmãs reais",
                  "Ferramentas para toda vida"
                ].map((benefit, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="text-gold shrink-0" size={20} />
                    <span className="text-charcoal/80 font-sans font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 relative bg-white p-8 rounded-3xl shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/d/1NKch4DmmwYnt_nyk15cv6UCKKoTozu4j" 
                alt="Ebook Desafio Mulher Raiz" 
                className="rounded-2xl w-full h-[500px] object-contain"
              />
              <div className="absolute -bottom-6 -right-6 bg-terracota text-white p-6 rounded-2xl shadow-xl">
                <span className="text-4xl font-bold block">30</span>
                <span className="text-sm font-sans uppercase tracking-widest">Dias de Cura</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SOBRE A AUTORA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-12 bg-cream/30 p-12 rounded-[40px] border border-sage/10">
            <div className="w-64 h-64 shrink-0 relative">
              <div className="absolute inset-0 border-4 border-terracota rounded-full -rotate-6 translate-x-2 translate-y-2" />
              <img 
                src="https://lh3.googleusercontent.com/d/1Bu7-HjpPu05b0-DJ8AN4hK2yBNz_309-" 
                alt="Suzana Martins" 
                className="w-full h-full object-cover rounded-full relative z-10"
              />
            </div>
            <div>
              <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase">A Facilitadora</span>
              <h2 className="text-5xl font-bold text-terracota mb-2">Suzana Martins</h2>
              <p className="text-sage font-sans font-medium mb-6">Mentora de Cura Feminina e Reconexão Ancestral</p>
              
              <blockquote className="text-xl italic text-charcoal/80 leading-relaxed mb-8 border-l-4 border-terracota pl-6 py-2">
                "Por muitos anos vivi a negação do meu feminino. Construí uma armadura de aço... Mas o corpo não mente. Adoeci. Foi quando entendi: precisava voltar para casa."
              </blockquote>
              
              <p className="text-charcoal/70 mb-8 font-body">Criei este desafio porque conheço o peso dessa armadura. Porque acredito que é hora de todas nós voltarmos para casa.</p>
              
              <Button 
                variant="secondary" 
                className="flex items-center gap-2"
                onClick={() => window.open('https://www.instagram.com/p/DUiPfgoERaS/', '_blank')}
              >
                Conheça Minha História <Instagram size={18} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DEPOIMENTOS */}
      <section className="py-24 bg-sage/5">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="">
            Depoimentos
          </SectionTitle>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Maria S.", place: "São Paulo", text: "Finalmente entendi que ser forte não significa ser dura. Este desafio me devolveu para mim mesma.", avatar: "https://i.pravatar.cc/100?u=1" },
              { name: "Ana P.", place: "Rio de Janeiro", text: "Nunca tinha me permitido cuidar de mim com tanto amor. 30 dias mudaram totalmente minha vida.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop" },
              { name: "Carla M.", place: "Belo Horizonte", text: "Reconectei com minha linhagem de forma que nunca imaginei. Sou agora uma mulher renovada.", avatar: "https://i.pravatar.cc/100?u=3" }
            ].map((dep, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-sage/10 relative"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(star => <span key={star} className="text-gold">★</span>)}
                </div>
                <p className="text-charcoal/80 italic mb-6 leading-relaxed">"{dep.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={dep.avatar} alt={dep.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <span className="block font-bold">{dep.name}</span>
                    <span className="text-xs text-sage font-sans uppercase tracking-widest">{dep.place}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INVESTIMENTO & GARANTIA */}
      <section id="investment" className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-cream rounded-artistic overflow-hidden shadow-artistic flex flex-col md:flex-row">
            <div className="md:w-1/2 p-16 flex flex-col justify-center">
              <p className="tracking-artistic text-sage mb-2">Investimento no seu retorno</p>
              <h2 className="text-4xl font-bold text-terracota mb-8 italic">Seu Florescimento</h2>
              
              <div className="mb-10">
                <p className="text-charcoal/40 text-sm mb-2 italic">De <span className="line-through">R$ 99,00</span> por apenas:</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-serif italic font-bold text-terracota">R$ 29</span>
                  <span className="text-3xl font-serif italic font-bold text-terracota">,90</span>
                </div>
                <p className="text-sage font-bold mt-4 tracking-wide uppercase text-xs">Ou 4x de R$ 8,14</p>
              </div>

              <div className="space-y-4 mb-10">
                {["Acesso Vitalício", "30 Práticas Guiadas", "Meditações Exclusivas"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm tracking-wide text-charcoal/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {item}
                  </div>
                ))}
              </div>
              
              <Button 
                variant="cta" 
                className="w-full"
                onClick={() => window.open('https://pay.hotmart.com/O105542937M', '_blank')}
              >
                Começar Jornada Agora
              </Button>
            </div>
            
            <div className="md:w-1/2 bg-terracota p-16 text-white flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-10 border border-white/30">
                <CheckCircle2 size={32} className="text-gold" />
              </div>
              <h3 className="text-3xl font-bold mb-6 italic">Garantia Mulher Raiz</h3>
              <p className="text-cream/80 mb-8 italic text-lg leading-relaxed">"Se em 30 dias você não sentir seu florescimento, devolvemos 100% do seu investimento. Nosso compromisso é com sua verdade."</p>
              <div className="tracking-artistic border border-white/20 px-6 py-2 rounded-full">
                Sua segurança total
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="py-24 bg-gradient-to-br from-gold/20 to-cream">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold text-terracota mb-6">Está Pronta Para Voltar Para Casa?</h2>
            <p className="text-2xl text-sage font-sans mb-12 max-w-2xl mx-auto">
              Você merece cuidado. Você merece amor. <br /> Você merece ser Mulher Raiz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                className="w-full sm:w-auto px-12 py-5 text-xl"
                onClick={() => window.open('https://pay.hotmart.com/O105542937M', '_blank')}
              >
                Sim, Eu Quero Me Reconectar!
              </Button>
              <button 
                className="flex items-center gap-2 text-sage font-bold hover:text-terracota transition-colors"
                onClick={() => window.open('https://wa.me/5519982340409', '_blank')}
              >
                <MessageCircle /> Tenho Dúvidas - Fale Comigo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionTitle subtitle="Tudo o que você precisa saber">Perguntas Frequentes</SectionTitle>
          <div className="space-y-2">
            {[
              { q: "Quanto tempo preciso dedicar por dia?", a: "Em média 15-20 minutos. É um compromisso suave com você mesma, planejado para caber na sua rotina, não para ser uma obrigação pesada." },
              { q: "Posso fazer se estou em terapia?", a: "Sim! Este desafio complementa perfeitamente qualquer trabalho terapêutico, oferecendo ferramentas práticas de conexão somática e emocional." },
              { q: "O que faço se perder um dia?", a: "Não há problema! Você tem acesso vitalício. Retome de onde parou. Não é sobre perfeição, é sobre a intenção do retorno." },
              { q: "Preciso ter experiência prévia?", a: "Nenhuma! O desafio foi desenhado para todas as mulheres, independente de sua experiência com meditação ou práticas espirituais." },
              { q: "O pagamento é seguro?", a: "Sim, utilizamos plataformas líderes de mercado com criptografia total para garantir sua segurança e privacidade." }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="bg-charcoal text-cream py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <h3 className="text-3xl font-bold text-gold mb-6 italic">Mulher Raiz</h3>
              <p className="text-cream/50 font-sans text-sm leading-relaxed">
                Um projeto de Suzana Martins dedicado ao resgate do feminino sagrado e à cura ancestral das mulheres.
              </p>
            </div>
            <div>
              <h4 className="font-sans font-bold uppercase tracking-widest text-sm mb-6 text-terracota">Contato</h4>
              <ul className="space-y-4 text-cream/70 text-sm">
                <li>mulherraiz0@gmail.com</li>
                <li>(19) 98234-0409</li>
              </ul>
            </div>
            <div>
              <h4 className="font-sans font-bold uppercase tracking-widest text-sm mb-6 text-terracota">Redes Sociais</h4>
              <div className="flex gap-4">
                <motion.a whileHover={{ y: -5 }} href="https://www.instagram.com/bysuzanamartins/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors"><Instagram size={20} /></motion.a>
                <motion.a whileHover={{ y: -5 }} href="https://www.youtube.com/@mulher_raiz_oficial" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors"><Youtube size={20} /></motion.a>
              </div>
            </div>
            <div>
              <h4 className="font-sans font-bold uppercase tracking-widest text-sm mb-6 text-terracota">Links</h4>
              <ul className="space-y-4 text-cream/70 text-sm">
                <li><a href="#" className="hover:text-gold">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-gold">Termos de Uso</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 text-center text-xs text-cream/30 font-sans tracking-widest">
            © 2026 SUZANA MARTINS. TODOS OS DIREITOS RESERVADOS.
          </div>
        </div>
      </footer>

    </div>
  );
}
