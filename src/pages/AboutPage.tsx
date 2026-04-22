import { motion } from 'framer-motion';
import { Shield, Target, Eye, Users } from 'lucide-react';

const PHOTOS = [
  "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/photo-6.jpeg",
  "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/photo-5.jpeg"
];

export default function AboutPage() {
  return (
    <main id="about-page-a1k2m3n4" className="pt-20">
      
      {/* Hero Header */}
      <section id="about-hero-b2p5r8w1" className="bg-[#111827] py-24 md:py-32">
        <div id="about-hero-container-c3v9k4n7" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            id="about-title-d4m8k2t6"
            className="text-4xl md:text-6xl font-display font-bold text-[#FFFFFF] mb-6"
          >
            Pasión por la <span className="text-[#D97706]">Excelencia Industrial</span>
          </motion.h1>
          <p id="about-intro-e5p1j7r9" className="text-[#9CA3AF] text-xl max-w-3xl mx-auto">
            Desde Maracaibo para toda Venezuela, brindamos soluciones de aire comprimido que impulsan el crecimiento y la productividad de nuestros clientes.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section id="about-story-f6x3j9v2" className="py-24 bg-[#FFFFFF]">
        <div id="story-container-g7m2k5t1" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="story-flex-h8p4r9w3" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div id="story-text-i9v1k6n4">
              <h2 id="story-heading-j1n7k3t5" className="text-3xl font-display font-bold text-[#1A1A1A] mb-6">Nuestra Historia</h2>
              <p id="story-p1-k2p8r4w6" className="text-[#4B5563] text-lg mb-6 leading-relaxed">
                Compresores Continuo Import C.A. nació con el firme propósito de llenar el vacío en el soporte técnico especializado y el suministro de equipos industriales de alta fidelidad en la región occidente de Venezuela.
              </p>
              <p id="story-p2-l3m9k1v7" className="text-[#4B5563] text-lg mb-8 leading-relaxed">
                Lo que comenzó como una pequeña empresa de servicio técnico se ha transformado en un referente de importación, representando marcas globales y manteniendo operativos los procesos críticos de empresas en sectores como el alimentario, petrolero y manufacturero.
              </p>
              <div id="story-values-m4p2r5w9" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#F3F4F6] rounded-xl text-[#0047AB]"><Shield size={24} /></div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A]">Compromiso</h4>
                    <p className="text-sm text-[#6B7280]">Cumplimos con cada promesa técnica.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#F3F4F6] rounded-xl text-[#0047AB]"><Users size={24} /></div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A]">Equipo</h4>
                    <p className="text-sm text-[#6B7280]">Personal certificado por fabricantes.</p>
                  </div>
                </div>
              </div>
            </div>
            <div id="story-img-col-n5n8k6t2" className="relative">
              <img src={PHOTOS[0]} alt="Equipo de Trabajo" className="rounded-3xl shadow-xl" id="story-img-o6x3j9v1" />
              <div id="story-badge-p7m1k4t8" className="absolute -bottom-10 left-10 bg-[#D97706] p-8 rounded-2xl shadow-2xl text-center hidden md:block">
                <p className="text-[#000000] text-5xl font-bold">100%</p>
                <p className="text-[#000000] font-bold text-sm uppercase tracking-wider">Disponibilidad</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section id="mission-vision-q8p5r2w4" className="py-24 bg-[#F9FAFB]">
        <div id="mv-container-r9v4k2n7" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="mv-grid-s1n7k3t5" className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div id="mission-card-t2m9k1v7" className="bg-[#FFFFFF] p-12 rounded-3xl shadow-lg">
              <Target id="mission-icon-u3x5j8v2" className="text-[#D97706] mb-6" size={48} />
              <h3 id="mission-title-v4p2r5w9" className="text-3xl font-display font-bold text-[#1A1A1A] mb-6">Misión</h3>
              <p id="mission-text-w5n8k6t2" className="text-[#4B5563] text-lg leading-relaxed">
                Proveer soluciones industriales de aire comprimido a través de la importación de equipos de alta eficiencia y la prestación de servicios técnicos de excelencia, garantizando la continuidad operativa y rentabilidad de nuestros clientes.
              </p>
            </div>
            <div id="vision-card-x6p1j7r9" className="bg-[#1A1A1A] p-12 rounded-3xl shadow-lg">
              <Eye id="vision-icon-y7x3j9v2" className="text-[#D97706] mb-6" size={48} />
              <h3 id="vision-title-z8m2k5t1" className="text-3xl font-display font-bold text-[#FFFFFF] mb-6">Visión</h3>
              <p id="vision-text-a9v1k6n4" className="text-[#9CA3AF] text-lg leading-relaxed">
                Consolidarnos como la empresa líder en Venezuela para el año 2030 en sistemas de aire comprimido, siendo reconocidos por nuestra innovación tecnológica, ética profesional y compromiso inquebrantable con el desarrollo industrial del país.
              </p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}