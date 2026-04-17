import { Outlet, Link, useLocation } from "react-router-dom";
import { Phone, Clock, MapPin, Facebook, Instagram, Menu, X, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Bar */}
      <div className="bg-medical-blue text-white py-2 px-4 hidden md:block text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> 0300 2197719</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Mon-Sat: 10 AM - 10 PM</span>
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 739 C, Tariq Rd, Block 2 P.E.C.H.S., Karachi</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-medical-green transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-medical-green transition-colors"><Instagram className="w-4 h-4" /></a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7JciG_1q2ARSmT2O80CsqKzf_jqFcY_yeRA&s" 
              alt="Al Rafia Logo" 
              className="h-10 md:h-12 object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="hidden sm:block">
              <span className="font-bold text-xl block text-medical-blue leading-tight pb-0.5">Clinic</span>
              <span className="text-[10px] text-medical-green font-bold uppercase tracking-wider block leading-none">Medical & Dental Care</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={cn(
                  "text-sm font-medium hover:text-medical-green transition-colors",
                  location.pathname === link.path ? "text-medical-green" : "text-text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/appointment" 
              className="bg-medical-green text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-emerald-500 transition-colors shadow-sm"
            >
              Book Appointment
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-medical-blue"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-4 py-4 flex flex-col gap-4 absolute w-full shadow-lg">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-base font-medium py-2 border-b border-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/appointment" 
              className="bg-medical-green text-white px-5 py-3 rounded-lg font-medium text-center mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Appointment
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8 border-t-4 border-medical-green">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-white p-2 rounded-xl inline-block">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7JciG_1q2ARSmT2O80CsqKzf_jqFcY_yeRA&s" 
                  alt="Al Rafia Logo" 
                  className="h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-bold text-xl block leading-tight text-white">Clinic</span>
                <span className="text-[10px] text-medical-green font-bold uppercase tracking-wider block mt-1">Medical & Dental</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Trusted Medical & Dental Care in Karachi. Dr. M Rizwan provides professional and compassionate care for you and your family.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><Link to="/about" className="hover:text-medical-green transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-medical-green transition-colors">Services</Link></li>
              <li><Link to="/appointment" className="hover:text-medical-green transition-colors">Book Appointment</Link></li>
              <li><Link to="/contact" className="hover:text-medical-green transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>General Consultation</li>
              <li>Dental Checkups</li>
              <li>Teeth Whitening</li>
              <li>Basic Treatments</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Contact Info</h3>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-medical-green shrink-0" />
                <span>739 C, Tariq Rd, Block 2 P.E.C.H.S.,<br/>Karachi, 75400, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-medical-green shrink-0" />
                <span>0300 2197719</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-medical-green shrink-0" />
                <span>Mon-Sat: 10 AM - 10 PM<br/>Sunday: Closed</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Al Rafia Clinic. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-medical-blue transition-all"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-medical-blue transition-all"><Instagram className="w-4 h-4" /></a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923002197719" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        {/* Simple ping animation dot */}
        <span className="absolute top-0 right-0 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
      </a>
    </div>
  );
}
