import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Settings, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const PHOTOS = [
  "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/photo-0.jpeg",
  "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/photo-1.jpeg",
  "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/photo-2.jpeg"
];

export default function HomePage() {
  return (
    <main id="home-page-container-a1k2m3n4" className="overflow-hidden">
      
      {/* Hero Section */}
      <section 
        id="hero-section-b2p5r8w1" 
        className="relative min-h-screen flex items-center justify-center pt-20"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1737874132953-b39a4812875d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbXByZXNvcmVzJTIwY29udGludW8lMjBpbXBvcnQlMjBtdWx0aXBhZ2V8ZW58MHwwfHx8MTc3NjgyOTI2M3ww&ixlib=rb-4.1.0&q=80&w=1080')`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }}
      >
        <div id="hero-scrim-c3v9k4n7" className="absolute inset-0 bg-[#000000]/60 z-0"></div>
        <div id="hero-content-d4m8k2t6" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
            id="hero-heading-e5p1j7r9"
            className="text-4xl md:text-7xl font-bold text-[#FFFFFF] mb-6 leading-tight"
          >
            Potencia Industrial <br /> <span className="text-[#013cc6]">Sin Interrupciones</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            id="hero-subheading-f6x3j9v2"
            className="text-lg md:text-2xl text-[#F3F4F6] max-w-3xl mx-auto mb-10"
          >
            Venta de compresores al mayor y detal, además de repuestos de refrigeración como motores, condensadores y más, con cobertura regional y nacional.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.4 }}
            id="hero-cta-group-g7m2k5t1"
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              to="/services" 
              id="hero-cta-primary-h8p4r9w3"
              className="px-8 py-4 bg-[#013cc6] text-[#000000] font-bold rounded-full hover:bg-[#002f99] hover:text-[#FFFFFF] transition-all flex items-center justify-center gap-2"
            >
              Ver Catálogo <ArrowRight size={20} />
            </Link>
            <Link 
              to="/contact" 
              id="hero-cta-secondary-i9v1k6n4"
              className="px-8 py-4 bg-transparent border-2 border-[#FFFFFF] text-[#FFFFFF] font-bold rounded-full hover:bg-[#FFFFFF] hover:text-[#000000] transition-all"
            >
              Solicitar Presupuesto
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Strip */}
      <section id="trust-strip-j1n7k3t5" className="bg-[#111827] py-10 border-b border-[#1F2937]">
        <div id="trust-container-k2p8r4w6" className="max-w-7xl mx-auto px-4 overflow-hidden">
          <div id="trust-grid-l3m9k1v7" className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60 grayscale">
            <div className="text-[#FFFFFF] font-display font-bold text-xl uppercase tracking-widest">Eficiencia</div>
            <div className="text-[#FFFFFF] font-display font-bold text-xl uppercase tracking-widest">Flexibilidad</div>
            <div className="text-[#FFFFFF] font-display font-bold text-xl uppercase tracking-widest">Innovación</div>
            <div className="text-[#FFFFFF] font-display font-bold text-xl uppercase tracking-widest">Precisión</div>
          </div>
        </div>
      </section>

      {/* Quick Services Section */}
      <section id="quick-services-m4p2r5w9" className="py-24 bg-[#FFFFFF]">
        <div id="qs-container-n5n8k6t2" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="qs-header-o6x3j9v1" className="text-center mb-16">
            <h2 id="qs-title-p7m1k4t8" className="text-3xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-4">Servicios a Nivel Nacional</h2>
            <div id="qs-underline-q8p5r2w4" className="w-24 h-1 bg-[#013cc6] mx-auto"></div>
          </div>

          <div id="qs-grid-r9v4k2n7" className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <ShieldCheck size={40} />, title: "Marcas Confiables", desc: "Importamos compresores y repuestos de marcas reconocidas para garantizar desempeño y durabilidad." },
              { icon: <Zap size={40} />, title: "Venta Mayor y Detal", desc: "Atendemos compras al mayor y al detal para clientes comerciales, técnicos y particulares." },
              { icon: <Settings size={40} />, title: "Repuestos de Refrigeración", desc: "Contamos con motores, condensadores y una línea variada de productos para refrigeración." }
            ].map((service, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                id={`qs-card-https://images.unsplash.com/photo-1580395203943-d739dd7cf5f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxxdWllcm8lMjBhbWJhcyUyMGNvc2FzJTIwYWN0dWFsaXphciUyMGhvbWV8ZW58MHwwfHx8MTc3NjgyOTgxMXww&ixlib=rb-4.1.0&q=80&w=1080-s1n7k3t5`}
                className="p-10 bg-[#F9FAFB] rounded-2xl shadow-sm border border-[#E5E7EB]"
              >
                <div id={`qs-icon-https://images.unsplash.com/photo-1580395203943-d739dd7cf5f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxxdWllcm8lMjBhbWJhcyUyMGNvc2FzJTIwYWN0dWFsaXphciUyMGhvbWV8ZW58MHwwfHx8MTc3NjgyOTgxMXww&ixlib=rb-4.1.0&q=80&w=1080-t2m9k1v7`} className="text-[#0047AB] mb-6">{service.icon}</div>
                <h3 id={`qs-card-title-https://images.unsplash.com/photo-1580395203943-d739dd7cf5f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxxdWllcm8lMjBhbWJhcyUyMGNvc2FzJTIwYWN0dWFsaXphciUyMGhvbWV8ZW58MHwwfHx8MTc3NjgyOTgxMXww&ixlib=rb-4.1.0&q=80&w=1080-u3x5j8v2`} className="text-2xl font-display font-bold text-[#1A1A1A] mb-4">{service.title}</h3>
                <p id={`qs-card-desc-https://images.unsplash.com/photo-1580395203943-d739dd7cf5f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxxdWllcm8lMjBhbWJhcyUyMGNvc2FzJTIwYWN0dWFsaXphciUyMGhvbWV8ZW58MHwwfHx8MTc3NjgyOTgxMXww&ixlib=rb-4.1.0&q=80&w=1080-v4p2r5w9`} className="text-[#4B5563] leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section id="about-preview-w5n8k6t2" className="py-24 bg-[#F3F4F6] overflow-hidden">
        <div id="ap-container-x6p1j7r9" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="ap-flex-y7x3j9v2" className="flex flex-col lg:flex-row items-center gap-16">
            <div id="ap-image-col-z8m2k5t1" className="w-full lg:w-1/2 relative">
              <img 
                src={PHOTOS[1]} 
                alt="Mantenimiento de Compresor" 
                className="rounded-3xl shadow-2xl z-10 relative" 
                id="ap-main-img-a9v1k6n4"
              />
              <div id="ap-decor-b1n7k3t5" className="absolute -bottom-8 -right-8 w-64 h-64 bg-[#0047AB] rounded-3xl -z-0 hidden md:block"></div>
            </div>
            <div id="ap-content-col-c2p8r4w6" className="w-full lg:w-1/2">
              <h4 id="ap-label-d3m9k1v7" className="text-[#0047AB] font-bold tracking-widest uppercase mb-4">Nuestra Empresa</h4>
              <h2 id="ap-title-e4x5j8v2" className="text-3xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-8">Enfocados en brindar la mejor calidad en marcas internacionales industriales a nivel nacional</h2>
              <p id="ap-text-f5p2r5w9" className="text-[#4B5563] text-lg mb-8 leading-relaxed">
                En Compresores Continuo Import C.A., comercializamos compresores y repuestos de refrigeración con atención cercana desde Maracaibo para toda Venezuela, ofreciendo disponibilidad y respaldo en cada compra.
              </p>
              <div id="ap-stats-g6n8k6t2" className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <p className="text-4xl font-bold text-[#013cc6]">15+</p>
                  <p className="text-[#4B5563] font-medium">Años de Experiencia</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#013cc6]">500+</p>
                  <p className="text-[#4B5563] font-medium">Clientes Satisfechos</p>
                </div>
              </div>
              <Link 
                to="/about" 
                id="ap-cta-h7p1j7r9"
                className="inline-flex items-center gap-2 font-bold text-[#0047AB] hover:text-[#003366] transition-colors underline"
              >
                Conoce más sobre nosotros <ArrowRight size={20} />
              </Link>
              {/* Instagram Link Placeholder */}
              <div id="ap-instagram-link-p1q2r3s4" className="mt-6">
                <a
                  href="https://www.instagram.com/compresorescontinuoimport/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#0047AB] hover:text-[#003366] transition-colors"
                >
                  <Instagram size={24} />
                  <span className="font-bold">Síguenos en Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="final-cta-i8x3j9v2" className="py-20 bg-[#0047AB] relative overflow-hidden">
        <div id="cta-blur-j9m2k5t1" className="absolute top-0 right-0 w-96 h-96 bg-[#FFFFFF]/10 blur-[100px] rounded-full"></div>
        <div id="cta-container-k1n7k3t5" className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 id="cta-title-l2p8r4w6" className="text-3xl md:text-5xl font-display font-bold text-[#FFFFFF] mb-8">
            ¿Necesita compresores o repuestos confiables?
          </h2>
          <p id="cta-desc-m3m9k1v7" className="text-[#E5E7EB] text-xl mb-10 max-w-2xl mx-auto">
            Contáctenos hoy mismo y reciba asesoría comercial para compras al mayor o detal en todo el país.
          </p>
          <Link 
            to="/contact" 
            id="cta-button-n4x5j8v2"
            className="px-10 py-5 bg-[#FFFFFF] text-[#0047AB] font-bold rounded-full text-lg shadow-xl hover:bg-[#F3F4F6] transition-all"
          >
            Contactar a un Especialista
          </Link>
        </div>
      </section>

    </main>
  );
}