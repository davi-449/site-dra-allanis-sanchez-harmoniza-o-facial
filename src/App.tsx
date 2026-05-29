import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Star, CheckCircle2, ChevronDown, MapPin, Instagram, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { ImagePlaceholder } from './ImagePlaceholder';

// --- Animations ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

// --- Constants ---
const WHATSAPP_LINK = "https://wa.me/5511973069006";
const LATITUDE = "-23.667913";
const LONGITUDE = "-46.45566";

// --- Components ---

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4 rounded-2xl px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-secondary" />
        <span className="font-display font-bold text-lg tracking-tight">Dra. Allanis Sanchez</span>
      </div>
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40"
      >
        <Phone className="w-4 h-4" />
        Agendar Consulta
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-24 pb-12 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10"></div>
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-6">
            <Star className="w-4 h-4 fill-secondary text-secondary" />
            <span>Mais de 3 Anos Transformando Vidas</span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6">
            A Arte da <span className="text-gradient">Harmonização Facial</span> e do Emagrecimento.
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-text-muted text-lg md:text-xl mb-8 leading-relaxed">
            Descubra a sua melhor versão com procedimentos de alto padrão estético. A Dra. Allanis Sanchez traz exclusividade e resultados reais para sua jornada de beleza e saúde.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-semibold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Agendar Avaliação VIP
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative h-[600px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/40"
        >
          <ImagePlaceholder text="Dra. Allanis em Atendimento (Vertical)" />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative aspect-square rounded-[2.5rem] overflow-hidden shadow-xl"
          >
            <ImagePlaceholder text="Foto da Clínica / Estrutura" />
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="order-1 lg:order-2"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold mb-6">
              A Excelência como Padrão.
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-text-muted text-lg mb-6 leading-relaxed">
              Com mais de 3 anos de experiência sólida no mercado, a clínica da Dra. Allanis Sanchez tornou-se sinônimo de resultados duradouros e naturais. Nossa abordagem une ciência avançada, técnica apurada e um olhar artístico inigualável.
            </motion.p>
            <motion.ul variants={staggerContainer} className="space-y-4 mb-8">
              {[
                "Ambiente luxuoso e acolhedor",
                "Tratamentos individualizados de emagrecimento",
                "Harmonização pautada na naturalidade",
                "Equipamentos de última geração"
              ].map((item, i) => (
                <motion.li key={i} variants={fadeInUp} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                  <span className="font-medium">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "Harmonização Facial",
      description: "Técnicas avançadas para realçar sua beleza natural, corrigindo assimetrias e prevenindo o envelhecimento com máxima sutileza.",
      image: "Foto Procedimento Facial"
    },
    {
      title: "Emagrecimento Profissional",
      description: "Protocolos injetáveis e acompanhamento contínuo para perda de peso saudável e sustentável, esculpindo seu corpo de dentro para fora.",
      image: "Foto Resultados Emagrecimento"
    },
    {
      title: "Rejuvenescimento",
      description: "Bioestimuladores de colágeno, botox e fios de sustentação aplicados com a precisão exigida pelo alto padrão de estética.",
      image: "Foto Rejuvenescimento Natural"
    }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Nossos Serviços Premium
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-muted text-lg"
          >
            Cada procedimento é uma obra de arte cuidadosamente planejada para as suas necessidades exclusivas.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-[2rem] p-6 hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="h-64 mb-6 rounded-2xl overflow-hidden">
                <ImagePlaceholder text={service.image} className="group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">{service.title}</h3>
              <p className="text-text-muted leading-relaxed mb-6">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VIPSection() {
  return (
    <section className="py-32 relative overflow-hidden bg-text-main text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/40 via-transparent to-transparent opacity-50"></div>
      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-8 flex justify-center">
            <ShieldCheck className="w-16 h-16 text-secondary" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-display font-bold mb-8">
            O Protocolo Exclusivo Dra. Allanis Sanchez
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-white/80 text-lg md:text-xl mb-12 leading-relaxed">
            Nós não apenas realizamos procedimentos, nós criamos experiências. O Protocolo Exclusivo da Dra. Allanis Sanchez - Harmonização Facial integra saúde integrativa e emagrecimento com um plano de cuidado personalizado 360º. Uma imersão no luxo, conforto e, acima de tudo, em resultados que falam por si.
          </motion.p>
          <motion.a 
            variants={fadeInUp}
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-10 py-5 rounded-full text-lg font-bold hover:bg-secondary/90 transition-all shadow-xl hover:shadow-secondary/50"
          >
            Quero o Atendimento VIP
            <Sparkles className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="glass-panel rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[80px]"></div>
          
          <div className="grid lg:grid-cols-2 gap-16 relative z-10 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold mb-6">
                A Escolha Certa.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-text-muted text-lg mb-10">
                A confiança dos nossos pacientes é refletida na nossa reputação impecável. Mais do que estética, entregamos autoestima renovada com segurança absoluta.
              </motion.p>
              
              <div className="flex flex-col sm:flex-row gap-8">
                <motion.div variants={fadeInUp}>
                  <div className="flex items-center gap-1 text-secondary mb-2">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-current" />)}
                  </div>
                  <div className="text-4xl font-display font-bold">5.0</div>
                  <div className="text-text-muted">Rating Máximo</div>
                </motion.div>
                
                <motion.div variants={fadeInUp} className="hidden sm:block w-px bg-black/10"></motion.div>
                
                <motion.div variants={fadeInUp}>
                  <div className="text-4xl font-display font-bold text-primary mb-2">+101</div>
                  <div className="text-text-muted">Avaliações Positivas</div>
                </motion.div>
              </div>
            </motion.div>
            
            <div className="relative">
              <ImagePlaceholder text="Depoimentos ou Certificações" className="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: "Camila V.",
      text: "A Dra. Allanis mudou minha percepção sobre emagrecimento. O acompanhamento é irretocável e a clínica é um luxo!"
    },
    {
      name: "Juliana R.",
      text: "Minha harmonização facial ficou super natural. Confio de olhos fechados. Mais de 3 anos sendo paciente e sempre me surpreendo."
    },
    {
      name: "Mariana S.",
      text: "Atendimento VIP de verdade. Desde o café na recepção até o pós-procedimento. A melhor escolha que fiz por mim."
    }
  ];

  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Vozes de Quem Vivenciou</h2>
          <p className="text-text-muted text-lg">Leia as experiências de quem já transformou sua autoestima conosco.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background rounded-3xl p-8 shadow-sm border border-black/5 relative"
            >
              <Star className="w-8 h-8 text-secondary/30 absolute top-6 right-6" />
              <div className="flex items-center gap-1 mb-6 text-secondary">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-text-main italic mb-6">"{test.text}"</p>
              <div className="font-bold">{test.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "O que é o Serviço de Emagrecimento da clínica?",
      a: "É um acompanhamento integrado que utiliza protocolos modernos, suplementação avançada e tratamentos injetáveis para acelerar o emagrecimento de forma saudável, sempre respeitando a sua biologia."
    },
    {
      q: "A Harmonização Facial dói?",
      a: "Priorizamos o conforto absoluto. Utilizamos anestésicos de alta performance e técnicas refinadas para garantir que sua experiência seja o mais tranquila e indolor possível."
    },
    {
      q: "Quanto tempo dura o efeito da Harmonização?",
      a: "Depende dos materiais utilizados e do metabolismo de cada paciente. Produtos com ácido hialurônico costumam durar de 8 a 12 meses, enquanto bioestimuladores promovem resultados que podem durar mais de 1 ano e meio."
    }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Dúvidas Frequentes</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="text-xl font-bold mb-3 flex justify-between items-center">
                {faq.q}
                <ChevronDown className="w-5 h-5 text-primary" />
              </h3>
              <p className="text-text-muted">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-text-main text-white pt-24 pb-8 rounded-t-[3rem]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <div>
            <h2 className="text-3xl font-display font-bold mb-6">Dra. Allanis Sanchez</h2>
            <p className="text-white/60 mb-8 max-w-md">
              Referência em Harmonização Facial e Emagrecimento. A arte de revelar a sua melhor versão com elegância e tecnologia.
            </p>
            <div className="space-y-4">
              <a href={WHATSAPP_LINK} className="flex items-center gap-3 text-white/80 hover:text-secondary transition-colors">
                <Phone className="w-5 h-5" />
                (11) 97306-9006
              </a>
              <div className="flex items-center gap-3 text-white/80">
                <Clock className="w-5 h-5" />
                Atendimento com Hora Marcada
              </div>
              <div className="flex items-start gap-3 text-white/80">
                <MapPin className="w-5 h-5 shrink-0 mt-1" />
                <span>Localização Privilegiada</span>
              </div>
            </div>
          </div>
          
          <div className="rounded-2xl overflow-hidden shadow-2xl h-[300px] lg:h-full min-h-[300px]">
            <iframe 
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500" 
              loading="lazy" 
              allowFullScreen 
              src={`https://maps.google.com/maps?q=${LATITUDE},${LONGITUDE}&z=15&output=embed`}
            ></iframe>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} Dra. Allanis Sanchez. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <VIPSection />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
