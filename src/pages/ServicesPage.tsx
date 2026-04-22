import { motion } from 'framer-motion';
import { CheckCircle2, Factory, Cog, Wrench, Circle, Package, MapPin, Truck, Instagram } from 'lucide-react';

const PHOTOS = [
  "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/photo-2.jpeg",
  "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/photo-3.jpeg",
  "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/photo-4.jpeg"
];

export default function ServicesPage() {
  const services = [
    {
      id: "serv-1-compresores-a1b2c3d4",
      icon: <Cog className="text-[#013cc6]" size={32} />,
      title: "Venta de Compresores",
      desc: "Importamos y distribuimos compresores de tornillo, pistón y centrífugos, con opciones especializadas para pequeñas y grandes industrias, de las marcas más prestigiosas del mercado internacional.",
      image: PHOTOS[0],
      features: ["Equipos de tornillo lubricados", "Compresores Oil-Free", "Tecnología Inverter", "Garantía extendida", "Modelos para pequeña industria", "Compresores industriales de alta capacidad"]
    },
    {
      id: "serv-2-tratamiento-e5f6g7h8",
      icon: <Wrench className="text-[#013cc6]" size={32} />,
      title: "Motores y Condensadores",
      desc: "Disponemos de motores, condensadores y componentes clave para equipos de refrigeración y aplicaciones comerciales.",
      image: PHOTOS[1],
      features: ["Motores para refrigeración", "Condensadores", "Componentes eléctricos", "Opciones para diferentes capacidades"]
    },
    {
      id: "serv-3-servicio-i9j0k1l2",
      icon: <Circle className="text-[#013cc6]" size={32} />,
      title: "Asesoría Comercial",
      desc: "Brindamos orientación para seleccionar el compresor o repuesto adecuado según su necesidad y presupuesto.",
      image: PHOTOS[2],
      features: ["Atención personalizada", "Guía para compra al mayor", "Soporte para compra al detal", "Recomendación de productos"]
    },
    {
      id: "serv-4-repuestos-m3n4o5p6",
      icon: <Package className="text-[#013cc6]" size={32} />,
      title: "Repuestos y Consumibles",
      desc: "Amplio stock de repuestos y consumibles para compresores y refrigeración. Ofrecemos venta al mayor y detal, con disponibilidad para clientes regionales y nacionales.",
      image: "https://images.unsplash.com/photo-1753050880836-a040f52296b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwc3BhcmUlMjBwYXJ0cyUyMGNvbGxlY3Rpb24lMjBzaGVsdmVzfGVufDB8MHx8fDE3NzY4MjkyNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      features: ["Repuestos para compresores", "Componentes de refrigeración", "Motores y condensadores", "Accesorios y consumibles", "Venta al mayor y detal", "Disponibilidad nacional"]
    }
  ];

  return (
    <main id="services-page-a1k2m3n4" className="pt-20 bg-[#FFFFFF]">
      
      {/* Header */}
      <section id="services-header-b2p5r8w1" className="py-24 bg-[#F9FAFB] border-b border-[#E5E7EB]">
        <div id="services-header-container-c3v9k4n7" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 id="services-title-d4m8k2t6" className="text-4xl md:text-6xl font-display font-bold text-[#1A1A1A] mb-6">Nuestros Servicios</h1>
          <p id="services-intro-e5p1j7r9" className="text-xl text-[#4B5563] max-w-3xl">
            Venta de compresores y repuestos de refrigeración para clientes al mayor y detal, con cobertura regional y nacional.
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section id="services-list-f6x3j9v2" className="py-24">
        <div id="services-list-container-g7m2k5t1" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              id={`service-item-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-h8p4r9w3`}
              className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div id={`service-img-col-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-i9v1k6n4`} className="w-full lg:w-1/2">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="rounded-3xl shadow-2xl w-full h-[400px] object-cover" 
                  id={`service-img-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-j1n7k3t5`}
                />
              </div>
              <div id={`service-text-col-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-k2p8r4w6`} className="w-full lg:w-1/2">
                <div id={`service-icon-box-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-l3m9k1v7`} className="mb-6">{service.icon}</div>
                <h2 id={`service-title-el-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-m4p2r5w9`} className="text-3xl md:text-4xl font-display font-bold text-[#1A1A1A] mb-6">{service.title}</h2>
                <p id={`service-desc-el-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-n5n8k6t2`} className="text-[#4B5563] text-lg mb-8 leading-relaxed">{service.desc}</p>
                <ul id={`service-features-list-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-o6x3j9v1`} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} id={`service-feature-https://images.unsplash.com/photo-1569235186275-626cb53b83ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxpbmRleHxlbnwwfDB8fHwxNzc2ODA4MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080-https://images.unsplash.com/photo-1764601841403-5c43713923c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY5NjV8MHwxfHNlYXJjaHwxfHxmJTIwaW5kZXh8ZW58MHwwfHx8MTc3NjgyOTgxMHww&ixlib=rb-4.1.0&q=80&w=1080-p1q2r3s4`} className="flex items-center gap-2 text-[#1A1A1A] font-medium">
                      <CheckCircle2 className="text-[#0047AB]" size={18} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* New Section: Cobertura Nacional y Ubicaciones */}
      <section id="coverage-locations-section-q1w2e3r4" className="py-24 bg-[#F9FAFA]">
        <div id="coverage-locations-container-t5y6u7i8" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="coverage-title-o9p0a1s2" className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-8">Cobertura Nacional y Puntos Estratégicos</h2>
          <p id="coverage-intro-d3f4g5h6" className="text-xl text-[#4B5563] max-w-3xl mx-auto mb-12">
            Llegamos a cada rincón de Venezuela con compresores y repuestos de refrigeración. Contamos con presencia en las principales ciudades para brindarle atención comercial de primera.
          </p>

          <div id="coverage-details-grid-j7k8l9z0" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-16">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              id="shipping-card-x1c2v3b4"
              className="bg-white p-8 rounded-2xl shadow-lg border border-[#E5E7EB] flex flex-col items-center"
            >
              <Truck className="text-[#013cc6] mb-4" size={48} id="shipping-icon-n5m6q7w8" />
              <h3 id="shipping-title-e9r0t1y2" className="text-2xl font-bold text-[#1A1A1A] mb-4">Envíos a Nivel Nacional</h3>
              <p id="shipping-desc-u3i4o5p6" className="text-[#4B5563] leading-relaxed">
                Realizamos envíos a nivel nacional, asegurando que sus equipos y repuestos lleguen a su destino de forma rápida y segura en todo el territorio venezolano.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              id="maracaibo-card-a7s8d9f0"
              className="bg-white p-8 rounded-2xl shadow-lg border border-[#E5E7EB] flex flex-col items-center"
            >
              <MapPin className="text-[#013cc6] mb-4" size={48} id="maracaibo-icon-g1h2j3k4" />
              <h3 id="maracaibo-title-l5z6x7c8" className="text-2xl font-bold text-[#1A1A1A] mb-4">Sede Principal: Maracaibo</h3>
              <p id="maracaibo-desc-v9b0n1m2" className="text-[#4B5563] leading-relaxed">
                Nuestra sede principal en Maracaibo ofrece centro de ventas y almacén para atender de forma ágil a la región occidental.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              id="caracas-card-q3w4e5r6"
              className="bg-white p-8 rounded-2xl shadow-lg border border-[#E5E7EB] flex flex-col items-center"
            >
              <MapPin className="text-[#013cc6] mb-4" size={48} id="caracas-icon-t7y8u9i0" />
              <h3 id="caracas-title-o1p2a3s4" className="text-2xl font-bold text-[#1A1A1A] mb-4">Oficina de Ventas: Caracas</h3>
              <p id="caracas-desc-d5f6g7h8" className="text-[#4B5563] leading-relaxed">
                Contamos con presencia comercial en Caracas para atender eficientemente la región central del país.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            id="instagram-cta-container-j9k0l1z2"
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <p id="instagram-cta-text-x3c4v5b6" className="text-xl text-[#4B5563] font-medium">Síguenos en Instagram para novedades y promociones:</p>
            <a 
              href="https://www.instagram.com/compresorescontinuoimport/" 
              target="_blank" 
              rel="noopener noreferrer"
              id="instagram-link-n7m8q9w0"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#013cc6] text-[#000000] font-bold rounded-full hover:bg-[#002f99] hover:text-[#FFFFFF] transition-all shadow-md"
            >
              <Instagram size={24} />
              @compresorescontinuoimport
            </a>
          </motion.div>
        </div>
      </section>

      {/* Quality Badge */}
      <section id="quality-section-p7m1k4t8" className="py-16 bg-[#111827]">
        <div id="quality-container-q8p5r2w4" className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div id="quality-info-v1c2b3n4" className="flex items-center gap-6">
            <Factory className="text-[#013cc6]" size={60} id="quality-icon-m5k6j7h8" />
            <div id="quality-text-g9f0d1s2">
              <h3 id="quality-title-r9v4k2n7" className="text-[#FFFFFF] text-2xl font-display font-bold">Ingeniería de Clase Mundial</h3>
              <p id="quality-desc-s1n7k3t5" className="text-[#9CA3AF]">Trabajamos con marcas confiables y productos de alta calidad.</p>
            </div>
          </div>
          <button 
            id="quality-cta-t2m9k1v7"
            onClick={() => window.location.href = '#/contact'}
            className="px-8 py-4 bg-[#013cc6] text-[#000000] font-bold rounded-full hover:bg-[#002f99] hover:text-[#FFFFFF] transition-all"
          >
            Solicitar Asesoría
          </button>
        </div>
      </section>

    </main>
  );
}