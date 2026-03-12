/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  Instagram, 
  CheckCircle2, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  Calendar, 
  ArrowRight,
  X,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const EXPERT = {
  name: "Luiza Gai",
  profession: "Dentista Especialista em Estética do Sorriso",
  city: "Caxias do Sul - RS",
  whatsapp: "https://api.whatsapp.com/send/?phone=54999663997&text&type=phone_number&app_absent=0&utm_source=ig",
  instagram: "https://www.instagram.com/luizagai.dentista/",
  heroImage: "https://i.imgur.com/Ym0iWqK.jpeg",
  aboutImage: "https://i.imgur.com/3NUPmiq.jpeg",
  certificateImage: "https://i.imgur.com/OAKjzpa.jpeg",
  gallery: [
    "https://i.imgur.com/UqG6u6n.jpeg",
    "https://i.imgur.com/bS3ljZS.jpeg",
    "https://i.imgur.com/fiSDkLQ.jpeg",
    "https://i.imgur.com/rRQewy8.jpeg",
    "https://i.imgur.com/VaNhFmX.jpeg",
    "https://i.imgur.com/glu8v2s.jpeg",
    "https://i.imgur.com/cu5Q3gu.jpeg",
    "https://i.imgur.com/h4XBKtE.jpeg",
    "https://i.imgur.com/ej4DAGd.jpeg",
    "https://i.imgur.com/u4YMTF7.jpeg"
  ]
};

const WhatsAppButton = ({ className = "", text = "Agendar primeira consulta gratuita no WhatsApp" }) => (
  <a 
    href={EXPERT.whatsapp}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-4 px-6 rounded-full shadow-lg transition-all transform hover:scale-105 active:scale-95 text-center ${className}`}
  >
    <MessageCircle size={24} />
    {text}
  </a>
);

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowFloatingBtn(true);
      } else {
        setShowFloatingBtn(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-[#E5D5C5]">
      {/* 1. HERO */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={EXPERT.heroImage} 
            alt={EXPERT.name}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 p-6 pb-12 text-white max-w-2xl mx-auto w-full"
        >
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-widest mb-4">
            Especialista em Estética
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-light leading-tight mb-4">
            Eu sou <span className="font-bold">{EXPERT.name}</span>, <br />
            Dentista em {EXPERT.city}.
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 font-light leading-relaxed">
            Transformo sorrisos através de técnicas avançadas e um olhar artístico, devolvendo a sua confiança de forma natural e segura.
          </p>
          
          <div className="flex flex-col items-center gap-3">
            <WhatsAppButton className="w-full" />
            <p className="text-xs text-white/60 flex items-center gap-1">
              <CheckCircle2 size={12} /> Resposta rápida • Sem compromisso
            </p>
          </div>
        </motion.div>
      </section>

      {/* 2. QUEM SOU EU */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <img 
                src={EXPERT.aboutImage} 
                alt="Dra. Luiza Gai" 
                className="rounded-2xl shadow-2xl w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#E5D5C5] rounded-2xl -z-10" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-serif font-bold mb-6">Autoridade e Cuidado</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Minha missão vai além da estética. Acredito que um sorriso bonito é a porta de entrada para uma vida com mais autoestima e felicidade. Em Caxias do Sul, dedico meu dia a dia a entender a individualidade de cada paciente.
            </p>
            <ul className="space-y-4">
              {[
                "Atendimento humanizado e focado em você",
                "Especialista em Lentes de Contato e Facetas",
                "Tecnologia de ponta para resultados naturais",
                "Ambiente acolhedor e exclusivo"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700">
                  <Sparkles className="text-[#B89470] shrink-0 mt-1" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3. RESULTADOS REAIS */}
      <section className="py-20 bg-[#F8F5F2]">
        <div className="px-6 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Resultados que Inspiram</h2>
            <p className="text-gray-600">Confira algumas transformações reais realizadas em meu consultório.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {EXPERT.gallery.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(img)}
                className="cursor-pointer overflow-hidden rounded-xl shadow-md aspect-square"
              >
                <img 
                  src={img} 
                  alt={`Resultado ${i + 1}`} 
                  className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-8 italic">
            *Resultados podem variar de pessoa para pessoa.
          </p>
        </div>
      </section>

      {/* 4. POR QUE CONFIAR EM MIM? */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold mb-4">Por que confiar o seu sorriso a mim?</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <ShieldCheck className="text-[#B89470]" size={32} />,
              title: "Avaliação Honesta",
              desc: "Transparência total sobre o que é necessário para o seu caso, sem procedimentos desnecessários."
            },
            {
              icon: <MessageCircle className="text-[#B89470]" size={32} />,
              title: "Atendimento Direto",
              desc: "Comunicação clara e acolhedora desde o primeiro contato até o pós-procedimento."
            },
            {
              icon: <Star className="text-[#B89470]" size={32} />,
              title: "Foco no Resultado",
              desc: "Busca incessante pela perfeição estética aliada à saúde funcional do seu sorriso."
            },
            {
              icon: <Sparkles className="text-[#B89470]" size={32} />,
              title: "Técnicas Modernas",
              desc: "Uso das melhores tecnologias e materiais disponíveis no mercado odontológico mundial."
            }
          ].map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="mb-4">{card.icon}</div>
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. CTA INTERMEDIÁRIO */}
      <section className="py-16 bg-[#1A1A1A] text-white text-center px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif mb-6">Sua transformação começa com uma conversa.</h2>
          <p className="text-white/70 mb-8">Agende sua primeira avaliação gratuita e descubra o potencial do seu sorriso.</p>
          <WhatsAppButton className="w-full md:w-auto" />
          <p className="mt-4 text-sm text-white/40">Consulta gratuita e sem compromisso.</p>
        </div>
      </section>

      {/* 6. COMO FUNCIONA */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-center mb-12">Como funciona a sua primeira consulta</h2>
        <div className="grid gap-8">
          {[
            { step: "01", title: "Contato via WhatsApp", desc: "Clique no botão e envie uma mensagem. Minha equipe agendará o melhor horário para você." },
            { step: "02", title: "Agendamento", desc: "Confirmamos sua presença e preparamos tudo para te receber com exclusividade." },
            { step: "03", title: "Avaliação Completa", desc: "No consultório, realizamos uma análise detalhada e gratuita para planejar seu novo sorriso." }
          ].map((item, i) => (
            <div key={i} className="flex gap-6 items-start">
              <span className="text-4xl font-serif font-bold text-[#E5D5C5]">{item.step}</span>
              <div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 p-6 bg-[#FDFCFB] border-l-4 border-[#B89470] rounded-r-xl">
          <p className="font-medium text-[#B89470]">Lembre-se: A primeira consulta é totalmente gratuita e sem compromisso.</p>
        </div>
      </section>

      {/* 7. MAIS PROVAS (CERTIFICADO) */}
      <section className="py-20 bg-[#F8F5F2] px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold mb-12">Especialização Contínua</h2>
          <div className="bg-white p-4 rounded-2xl shadow-xl inline-block mb-8">
            <img 
              src={EXPERT.certificateImage} 
              alt="Certificado Luiza Gai" 
              className="max-w-full h-auto rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-lg text-gray-700 italic leading-relaxed max-w-2xl mx-auto">
            "Acredito que a excelência vem da atualização constante. Estudar novas técnicas e materiais me permite oferecer sempre o que há de mais moderno e seguro para meus pacientes."
          </p>
        </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="py-24 px-6 text-center bg-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
          <Sparkles className="absolute top-10 left-10 text-[#B89470]" size={100} />
          <Sparkles className="absolute bottom-10 right-10 text-[#B89470]" size={150} />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
            Pronta para sorrir com <br className="hidden md:block" /> total confiança?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Não deixe para depois a transformação que você merece hoje. <br />
            Agende sua <span className="font-bold text-[#1A1A1A]">primeira consulta gratuita</span> agora mesmo.
          </p>
          <WhatsAppButton className="w-full md:w-auto text-xl px-12 py-6" />
          <div className="mt-8 flex items-center justify-center gap-4 text-gray-400">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="Paciente" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <p className="text-sm">+ de 500 sorrisos transformados</p>
          </div>
        </motion.div>
      </section>

      {/* 9. RODAPÉ */}
      <footer className="py-12 bg-[#1A1A1A] text-white px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold mb-1">{EXPERT.name}</h3>
            <p className="text-white/60 text-sm mb-1">{EXPERT.profession}</p>
            <p className="text-white/40 text-xs">{EXPERT.city}</p>
          </div>
          
          <div className="flex gap-6">
            <a 
              href={EXPERT.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
            >
              <Instagram size={24} />
            </a>
            <a 
              href={EXPERT.whatsapp} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
            >
              <MessageCircle size={24} />
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-white/20 text-xs">
          © {new Date().getFullYear()} {EXPERT.name}. Todos os direitos reservados.
        </div>
      </footer>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage} 
              alt="Visualização" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING WHATSAPP BUTTON */}
      <AnimatePresence>
        {showFloatingBtn && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="fixed bottom-6 right-6 z-[90] flex flex-col gap-3 items-end"
          >
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg text-gray-600 hover:text-black transition-colors border border-gray-200"
              aria-label="Voltar ao topo"
            >
              <ChevronUp size={20} />
            </button>
            <a 
              href={EXPERT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
            >
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold px-0 group-hover:px-2">
                Falar com Dra. Luiza
              </span>
              <MessageCircle size={28} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
