import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../UI/Button';
import logo from '../../assets/logo_1.png'; // Pastikan path ini benar

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* LOGO & BRAND NAME */}
        <a href="#" className="flex items-center gap-3 group">
           {/* Logo Image */}
           <img 
             src={logo} 
             alt="Mychanic Logo" 
             className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-110" 
           />
           
           {/* Brand Text */}
           <span className={`text-2xl font-bold font-display tracking-wide ${isScrolled ? 'text-mychanic-dark' : 'text-white'}`}>
             Mychanic
           </span>
        </a>

        {/* Desktop Menu */}
        <div className={`hidden md:flex gap-8 items-center font-medium ${isScrolled ? 'text-gray-600' : 'text-gray-200'}`}>
          <a href="#hero" className="hover:text-mychanic-light transition">Beranda</a>
          <a href="#services" className="hover:text-mychanic-light transition">Layanan</a>
          <a href="#workshops" className="hover:text-mychanic-light transition">Mitra Bengkel</a>
          <a href="#testimonials" className="hover:text-mychanic-light transition">Testimoni</a>
          <Button variant={isScrolled ? 'primary' : 'accent'}>Booking Sekarang</Button>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-mychanic-light">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute w-full bg-white shadow-lg p-6 flex flex-col gap-4 top-full left-0 border-t border-gray-100">
           <a href="#hero" className="text-gray-700 font-medium font-sans" onClick={() => setIsOpen(false)}>Beranda</a>
           <a href="#services" className="text-gray-700 font-medium font-sans" onClick={() => setIsOpen(false)}>Layanan</a>
           <a href="#workshops" className="text-gray-700 font-medium font-sans" onClick={() => setIsOpen(false)}>Mitra Bengkel</a>
           <Button variant="primary" className="w-full">Booking Sekarang</Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;