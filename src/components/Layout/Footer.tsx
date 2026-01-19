const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t-4 border-mychanic-light">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8 mb-12">
        <div>
          <h3 className="text-2xl font-bold text-mychanic-light mb-4">Mychanic</h3>
          <p className="text-gray-400 text-sm">Solusi digital nomor satu untuk kebutuhan otomotif dan perawatan kendaraan Anda.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Layanan</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-mychanic-accent">Service Berkala</a></li>
            <li><a href="#" className="hover:text-mychanic-accent">Inspeksi Mobil</a></li>
            <li><a href="#" className="hover:text-mychanic-accent">Derek 24 Jam</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Perusahaan</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-mychanic-accent">Tentang Kami</a></li>
            <li><a href="#" className="hover:text-mychanic-accent">Karir</a></li>
            <li><a href="#" className="hover:text-mychanic-accent">Kontak</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Hubungi Kami</h4>
          <p className="text-gray-400 text-sm">support@mychanic.id</p>
          <p className="text-gray-400 text-sm">+62 812 3456 7890</p>
        </div>
      </div>
      <div className="text-center text-gray-600 text-sm pt-8 border-t border-gray-800">
        &copy; {new Date().getFullYear()} Mychanic. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;