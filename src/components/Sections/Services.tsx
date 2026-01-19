import { Car, Settings, PenTool, Battery } from 'lucide-react';

const services = [
  { icon: <Car />, title: 'Service Berkala', desc: 'Ganti oli dan pengecekan standar 10.000km.' },
  { icon: <Settings />, title: 'Tune Up Mesin', desc: 'Kembalikan performa mesin seperti baru.' },
  { icon: <PenTool />, title: 'Body Repair', desc: 'Perbaikan penyok dan cat oven kualitas premium.' },
  { icon: <Battery />, title: 'Kelistrikan', desc: 'Diagnosa ECU dan perbaikan sistem kelistrikan.' },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-mychanic-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-mychanic-dark mb-4">Layanan Unggulan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Kami memastikan setiap aspek kendaraan Anda ditangani oleh ahlinya dengan peralatan standar industri.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border-b-4 border-transparent hover:border-mychanic-light">
              <div className="w-14 h-14 bg-mychanic-bg rounded-xl flex items-center justify-center text-mychanic-light mb-6 group-hover:bg-mychanic-light group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;