import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import SiteJourneyForm from '../components/SiteJourneyForm';

export default function ContactPage() {
  return (
    <main id="contact-page-a1k2m3n4" className="pt-20 bg-[#F3F4F6]">
      
      {/* Hero Header */}
      <section id="contact-header-b2p5r8w1" className="py-24 bg-[#111827]">
        <div id="contact-header-container-c3v9k4n7" className="max-w-7xl mx-auto px-4 text-center">
          <h1 id="contact-title-d4m8k2t6" className="text-4xl md:text-6xl font-display font-bold text-[#FFFFFF] mb-6">Hablemos de su Proyecto</h1>
          <p id="contact-intro-e5p1j7r9" className="text-[#9CA3AF] text-xl max-w-2xl mx-auto">
            Nuestro equipo comercial está listo para ayudarle a cotizar compresores y repuestos de refrigeración para compras al mayor o detal.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="contact-content-f6x3j9v2" className="py-24">
        <div id="contact-content-container-g7m2k5t1" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="contact-flex-h8p4r9w3" className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Form Column */}
            <div id="contact-form-col-i9v1k6n4" className="bg-[#FFFFFF] p-8 md:p-12 rounded-3xl shadow-xl">
              <h2 id="form-title-j1n7k3t5" className="text-3xl font-display font-bold text-[#1A1A1A] mb-8 flex items-center gap-3">
                <MessageSquare className="text-[#0047AB]" />
                Envíenos un Mensaje
              </h2>
              <SiteJourneyForm 
                formType="contact" 
                id="contact-form-k2p8r4w6"
                className="space-y-6"
                successMessage="Gracias por su mensaje. Un asesor comercial se pondrá en contacto con usted en breve."
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-[#374151]" htmlFor="name">Nombre Completo</label>
                    <input 
                      name="name" 
                      type="text" 
                      required 
                      className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0047AB] outline-none"
                      placeholder="Ej. Juan Pérez"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-[#374151]" htmlFor="company">Empresa</label>
                    <input 
                      name="company" 
                      type="text" 
                      className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0047AB] outline-none"
                      placeholder="Nombre de su empresa"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-[#374151]" htmlFor="email">Correo Electrónico</label>
                    <input 
                      name="email" 
                      type="email" 
                      required 
                      className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0047AB] outline-none"
                      placeholder="ejemplo@correo.com"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-[#374151]" htmlFor="phone">Teléfono</label>
                    <input 
                      name="phone" 
                      type="tel" 
                      className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0047AB] outline-none"
                      placeholder="+58 412 ..."
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-[#374151]" htmlFor="service">Servicio de Interés</label>
                  <select 
                    name="service" 
                    className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0047AB] outline-none"
                  >
                    <option>Compra de Compresor</option>
                    <option>Motores y Condensadores</option>
                    <option>Repuestos</option>
                    <option>Otro</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-[#374151]" htmlFor="message">Mensaje</label>
                  <textarea 
                    name="message" 
                    rows={4} 
                    className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0047AB] outline-none"
                    placeholder="¿Cómo podemos ayudarle?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full py-5 bg-[#0047AB] text-[#FFFFFF] font-bold rounded-xl hover:bg-[#003366] transition-all shadow-lg"
                >
                  Enviar Solicitud
                </button>
              </SiteJourneyForm>
            </div>

            {/* Info Column */}
            <div id="contact-info-col-l3m9k1v7" className="flex flex-col space-y-12">
              <div id="info-card-1-m4p2r5w9">
                <h3 id="info-title-1-n5n8k6t2" className="text-2xl font-display font-bold text-[#1A1A1A] mb-6">Información de Contacto</h3>
                <ul id="info-list-o6x3j9v1" className="space-y-6">
                  <li className="flex gap-4">
                    <div className="p-3 bg-[#FFFFFF] rounded-xl text-[#013cc6] shadow-sm"><Phone size={24} /></div>
                    <div>
                      <p className="text-sm text-[#6B7280] font-bold">Teléfono Directo</p>
                      <a href="tel:+584124077778" className="text-lg text-[#1A1A1A] font-medium">+58 412-4077778</a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="p-3 bg-[#FFFFFF] rounded-xl text-[#013cc6] shadow-sm"><Mail size={24} /></div>
                    <div>
                      <p className="text-sm text-[#6B7280] font-bold">Correo Electrónico</p>
                      <a href="mailto:compresorescontinuoimportca@gmail.com" className="text-lg text-[#1A1A1A] font-medium break-all">compresorescontinuoimportca@gmail.com</a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="p-3 bg-[#FFFFFF] rounded-xl text-[#013cc6] shadow-sm"><MapPin size={24} /></div>
                    <div>
                      <p className="text-sm text-[#6B7280] font-bold">Ubicación</p>
                      <p className="text-lg text-[#1A1A1A] font-medium">M8PM+JFX, Maracaibo 4005, Zulia, Venezuela</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="p-3 bg-[#FFFFFF] rounded-xl text-[#013cc6] shadow-sm"><Clock size={24} /></div>
                    <div>
                      <p className="text-sm text-[#6B7280] font-bold">Horario de Atención</p>
                      <p className="text-lg text-[#1A1A1A] font-medium">Lun - Vie: 8:00 AM - 5:00 PM</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div id="info-map-p7m1k4t8" className="flex-grow rounded-3xl overflow-hidden shadow-xl min-h-[300px] bg-[#E5E7EB] flex items-center justify-center text-[#9CA3AF] italic">
                <div className="text-center p-8">
                  <MapPin size={48} className="mx-auto mb-4" />
                  <p className="text-[#111111]">Mapa Interactivo: Maracaibo, Zulia</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}