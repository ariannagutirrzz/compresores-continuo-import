import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const LOGO_URL = "https://api.sitejourney.ai/storage/v1/object/public/site-assets/88e5a3ab-268b-4459-95cb-2d4239ab1741/pending-1776829191002/logo.jpeg";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';
  const navTheme = (!scrolled && isHome) ? 'transparent' : 'solid';

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Nosotros', path: '/about' },
    { name: 'Servicios', path: '/services' },
    { name: 'Contacto', path: '/contact' },
  ];

  return (
    <nav 
      id="navbar-container-a2k9m5v1" 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${navTheme === 'transparent' ? 'bg-transparent py-6' : 'bg-[#FFFFFF] shadow-md py-4'}`}
    >
      <div id="navbar-inner-b3n8k6t2" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div data-role="logo" id="navbar-logo-wrapper-c4p7r9w3" className="flex items-center">
          <Link to="/" id="navbar-logo-link-d5x2j4n6">
            <img 
              src={LOGO_URL} 
              alt="Compresores Continuo Import Logo" 
              className="h-12 w-auto object-contain" 
              id="navbar-logo-img-e6m9k1t8"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div id="navbar-desktop-links-f7w3n2r5" className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              id={`nav-link-${link.name.toLowerCase()}-g8x4j2v9`}
              className={`text-sm font-semibold transition-colors ${navTheme === 'transparent' ? 'text-[#FFFFFF] hover:text-[#D97706]' : 'text-[#1A1A1A] hover:text-[#0047AB]'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            id="nav-cta-button-h9m3k7t1"
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${navTheme === 'transparent' ? 'bg-[#D97706] text-[#000000] hover:bg-[#B45309]' : 'bg-[#0047AB] text-[#FFFFFF] hover:bg-[#003366]'}`}
          >
            Cotizar Ahora
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-trigger-i2v8k4n1"
          className="lg:hidden text-[#111111] drop-shadow-sm"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X id="mobile-close-icon-j3m7k9t2" className={navTheme === 'transparent' ? 'text-[#FFFFFF]' : 'text-[#1A1A1A]'} size={28} />
          ) : (
            <Menu id="mobile-open-icon-k4n5k2t3" className={navTheme === 'transparent' ? 'text-[#FFFFFF]' : 'text-[#1A1A1A]'} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div id="mobile-menu-overlay-l5v1m8n9" className="fixed inset-0 z-40 bg-[#FFFFFF] lg:hidden">
          <div id="mobile-menu-content-m6k2j4p7" className="flex flex-col items-center justify-center h-full space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                id={`mobile-nav-link-${link.name.toLowerCase()}-n7x9k3r1`}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-display font-bold text-[#1A1A1A] hover:text-[#0047AB]"
              >
                {link.name}
              </Link>
            ))}
            <div id="mobile-menu-contact-o8m4k2t5" className="flex flex-col items-center gap-4 pt-8 border-t border-[#E5E7EB] w-2/3">
              <p id="mobile-menu-phone-label-p9v3k1n7" className="text-[#4B5563] text-sm drop-shadow-sm">¿Necesitas ayuda?</p>
              <a 
                href="tel:+584126576347" 
                id="mobile-menu-phone-link-q1x5k8m2"
                className="flex items-center gap-2 text-xl font-bold text-[#0047AB] drop-shadow-sm"
              >
                <Phone size={20} />
                +58 412 6576347
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}