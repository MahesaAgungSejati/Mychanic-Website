import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Budi Santoso",
    car: "Toyota Avanza",
    text: "Awalnya ragu mau service di bengkel non-resmi, tapi lewat Mychanic saya nemu bengkel 'Maju Jaya' yang kerjanya rapi banget. Harganya transparan di awal, nggak ada biaya siluman!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=11" // Menggunakan placeholder avatar
  },
  {
    name: "Siti Aminah",
    car: "Honda Brio",
    text: "Sangat terbantu pas mobil mogok di jalan tol. Fitur derek 24 jam-nya responsif parah. Montirnya ramah dan ngejelasin masalahnya pake bahasa yang gampang dimengerti cewek.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "Dimas Anggara",
    car: "Mitsubishi Pajero",
    text: "Booking jadwal service jadi gampang, nggak perlu antri lama di bengkel. Riwayat perbaikan juga tersimpan rapi di aplikasi, jadi tau kapan harus ganti oli lagi.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=3"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-mychanic-bg relative overflow-hidden">
      {/* Dekorasi Background */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-mychanic-light opacity-5 rounded-br-full"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-mychanic-accent opacity-10 rounded-tl-full"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-mychanic-light font-semibold tracking-wide uppercase text-sm">Cerita Mereka</span>
          <h2 className="text-3xl md:text-4xl font-bold text-mychanic-dark mt-2">Apa Kata Pengguna Mychanic?</h2>
          <div className="w-20 h-1 bg-mychanic-accent mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-transparent hover:border-mychanic-light">
              <div className="mb-6 text-mychanic-light/20">
                <Quote size={40} />
              </div>
              
              <p className="text-gray-600 italic mb-6 leading-relaxed">"{item.text}"</p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-mychanic-accent"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{item.car}</p>
                </div>
              </div>

              <div className="flex gap-1 mt-4 border-t border-gray-100 pt-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={`${i < item.rating ? "text-mychanic-accent fill-mychanic-accent" : "text-gray-300"}`} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;