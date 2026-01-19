// Pastikan ekstensi file (.jpg / .jpeg) sesuai persis dengan nama file kamu di folder assets
import bengkel1 from '../../assets/bengkel1.jpeg';
import bengkel2 from '../../assets/bengkel2.jpg';
import bengkel3 from '../../assets/bengkel3.jpeg';

const workshops = [
  { 
    name: 'Bengkel Maju Jaya', 
    loc: 'Jakarta Selatan', 
    rating: 4.8, 
    img: bengkel1, // Menggunakan variabel import
    tags: ['AC Mobil', 'Kaki-kaki']
  },
  { 
    name: 'AutoFix Premium', 
    loc: 'Surabaya', 
    rating: 4.9, 
    img: bengkel2, 
    tags: ['Tune Up', 'Ganti Oli']
  },
  { 
    name: 'Mechanic Pro 99', 
    loc: 'Bandung', 
    rating: 4.7, 
    img: bengkel3, 
    tags: ['Body Repair', 'Cat Oven']
  },
];

const WorkshopList = () => {
  return (
    <section id="workshops" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* HEADER SECTION */}
        <div className="flex justify-between items-end mb-12">
           <div>
             <h2 className="text-3xl font-bold font-display text-mychanic-dark">Mitra Bengkel Pilihan</h2>
             <p className="text-gray-500 mt-2 font-sans">Bekerja sama dengan bengkel terbaik di kota Anda.</p>
           </div>
           <button className="text-mychanic-light font-semibold hover:text-mychanic-dark transition-colors">
             Lihat Semua &rarr;
           </button>
        </div>

        {/* LIST SECTION */}
        <div className="grid md:grid-cols-3 gap-8">
          {workshops.map((ws, idx) => (
            <div key={idx} className="group rounded-xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-white">
              
              {/* IMAGE CONTAINER */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={ws.img} 
                  alt={ws.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                {/* Overlay Gradient (Opsional: agar teks putih bisa terbaca jika ditaruh di atas gambar) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* CONTENT */}
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 font-display">{ws.name}</h3>
                    <p className="text-gray-500 text-sm mt-1 font-sans">{ws.loc}</p>
                  </div>
                  <span className="bg-mychanic-accent px-2 py-1 rounded text-xs font-bold text-mychanic-dark flex items-center gap-1">
                    ★ {ws.rating}
                  </span>
                </div>
                
                {/* TAGS */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2 flex-wrap">
                   {ws.tags.map((tag, tagIdx) => (
                     <span key={tagIdx} className="text-xs bg-purple-50 text-mychanic-dark px-2.5 py-1 rounded-md font-medium border border-purple-100">
                       {tag}
                     </span>
                   ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopList;