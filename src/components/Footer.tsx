import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

const LOGO_URL = "/logo-cci.png";

export default function Footer() {
  return (
    <footer id="footer-section-r2v9k5m1" className="bg-[#111827] pt-20 pb-10">
      <div id="footer-container-s3n8k7t2" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="footer-grid-t4p7r2w9" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div id="footer-brand-col-u5x3j6v1" className="flex flex-col space-y-6">
            <div data-role="logo" id="footer-logo-wrapper-v6m9k1t8">
              <img src={LOGO_URL} alt="Logo" className="h-16 w-auto object-contain" id="footer-logo-img-w7n3r5p2" />
            </div>
            <p id="footer-description-x8x2k4m9" className="text-[#9CA3AF] text-sm leading-relaxed">
              Venta de compresores al mayor y detal, además de repuestos para refrigeración como motores y condensadores, con cobertura regional y nacional.
            </p>
            <div id="footer-socials-y9v1k3n7" className="flex space-x-4">
              <a href="https://www.instagram.com/compresorescontinuoimport/" target="_blank" rel="noopener noreferrer" id="social-ig-z1x5k8m2" className="p-2 bg-[#1F2937] rounded-full text-[#FFFFFF] hover:bg-[#0047AB] transition-colors"><Instagram size={20} /></a>
              <a href="https://www.facebook.com/share/18Q8EMut1p/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" id="social-fb-a2n4k6t8" className="p-2 bg-[#1F2937] rounded-full text-[#FFFFFF] hover:bg-[#0047AB] transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div id="footer-links-col-b3x9j7v5" className="flex flex-col space-y-6">
            <h4 id="footer-links-title-c4m2k8r1" className="text-[#FFFFFF] font-display font-bold text-xl">Navegación</h4>
            <ul id="footer-links-list-d5p3j1n9" className="flex flex-col space-y-3">
              <li><Link to="/" id="footer-link-home-e6k4n2t7" className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors text-sm">Inicio</Link></li>
              <li><Link to="/about" id="footer-link-about-f7x8j5v3" className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors text-sm">Nosotros</Link></li>
              <li><Link to="/services" id="footer-link-services-g8m9k1t2" className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors text-sm">Servicios</Link></li>
              <li><Link to="/contact" id="footer-link-contact-h9p2j4n6" className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors text-sm">Contacto</Link></li>
            </ul>
          </div>

          {/* Services Col */}
          <div id="footer-services-col-i1v7k5m3" className="flex flex-col space-y-6">
            <h4 id="footer-services-title-j2n8k4t9" className="text-[#FFFFFF] font-display font-bold text-xl">Especialidades</h4>
            <ul id="footer-services-list-k3p9r2w5" className="flex flex-col space-y-3">
              <li id="footer-service-item-1-l4x1j7v8" className="text-[#9CA3AF] text-sm">Compresores al Mayor y Detal</li>
              <li id="footer-service-item-2-m5k3n9t2" className="text-[#9CA3AF] text-sm">Motores para Refrigeración</li>
              <li id="footer-service-item-3-n6p2j5r4" className="text-[#9CA3AF] text-sm">Condensadores</li>
              <li id="footer-service-item-4-o7v8k1m3" className="text-[#9CA3AF] text-sm">Repuestos Variados</li>
            </ul>
          </div>

          {/* Contact Col */}
          <div id="footer-contact-col-p8n4k2t7" className="flex flex-col space-y-6">
            <h4 id="footer-contact-title-q9p3j6n1" className="text-[#FFFFFF] font-display font-bold text-xl">Contacto Directo</h4>
            <ul id="footer-contact-list-r1x7k9m2" className="flex flex-col space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#013cc6] flex-shrink-0" size={18} />
                <span id="footer-addr-s2n4k6t8" className="text-[#9CA3AF] text-sm">M8PM+JFX, Maracaibo 4005, Zulia, Venezuela</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#013cc6] flex-shrink-0" size={18} />
                <a href="tel:+584124077778" id="footer-phone-t3m9k1v5" className="text-[#9CA3AF] hover:text-[#FFFFFF] text-sm">+58 412-4077778</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#013cc6] flex-shrink-0" size={18} />
                <a href="mailto:compresorescontinuoimportca@gmail.com" id="footer-email-u4p7r2w9" className="text-[#9CA3AF] hover:text-[#FFFFFF] text-sm break-all">compresorescontinuoimportca@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div id="footer-bottom-v5x3j6n1" className="pt-8 border-t border-[#1F2937] flex flex-col md:flex-row justify-between items-center gap-4">
         
        </div>
      </div>
    </footer>
  );
}