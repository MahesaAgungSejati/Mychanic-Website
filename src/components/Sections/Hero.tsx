import Button from '../UI/Button';
import { ArrowRight } from 'lucide-react';
import ImageHero from '../../assets/hero.jpg'; // Pastikan path ini benar

const Hero = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-mychanic-dark via-mychanic-light to-purple-900 z-0"></div>
      
      {/* Decorative Circles */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-mychanic-accent opacity-20 rounded-full blur-3xl animate-pulse"></div>
      
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* TEXT CONTENT (KIRI) */}
        <div className="text-white space-y-6">
          <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-mychanic-accent font-medium text-sm border border-white/20">
            #1 Platform Bengkel Digital
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-wide font-display">
            Perawatan Mobil <br />
            <span className="text-mychanic-accent">Tanpa Ribet.</span>
          </h1>
          <p className="text-lg text-gray-200 max-w-lg">
            Temukan bengkel terpercaya di sekitarmu, booking jadwal service, dan pantau riwayat perbaikan kendaraan dalam satu aplikasi.
          </p>
          <div className="flex gap-4 pt-4">
            <Button variant="accent" className="flex items-center gap-2">
              Cari Bengkel <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-mychanic-dark">
              Pelajari Cara Kerja
            </Button>
          </div>
        </div>
        
        {/* IMAGE CARD (KANAN) */}
        <div className="relative">
           {/* Card Container - Tampilan tidak diubah (tetap rotate & glass effect) */}
           <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition duration-500">
              
              {/* IMAGE WRAPPER */}
              {/* Hapus 'flex items-center', tambah 'overflow-hidden' agar zoom gambar rapi */}
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden relative group">
                 <img 
                   src={ImageHero} 
                   alt="Mychanic Hero" 
                   // Perbaikan di sini: w-full h-full object-cover agar gambar mengisi penuh kotak
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                 />
              </div>

              {/* Status Bar (Bawah) - Tetap ada */}
              <div className="mt-4 flex justify-between items-center text-white">
                 <div>
                    <p className="text-sm text-gray-300">Siap Melayani Anda</p>
                    <p className="font-bold text-mychanic-accent">24 JAM</p>
                 </div>
                 <div className="h-10 w-10 bg-green-500 rounded-full flex items-center justify-center">✓</div>
              </div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;