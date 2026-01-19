import Button from '../UI/Button';

const CTA = () => {
  return (
    <section className="py-20 bg-mychanic-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Siap Merawat Kendaraan Anda?</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Jangan tunggu sampai mogok. Dapatkan promo spesial diskon 20% untuk booking pertama Anda melalui Mychanic.
        </p>
        <Button variant="accent" className="text-lg px-8 py-3">Download Aplikasi Sekarang</Button>
      </div>
    </section>
  );
};

export default CTA;