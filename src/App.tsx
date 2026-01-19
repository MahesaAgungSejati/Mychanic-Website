import Navbar from './components/Layout/Navbar';
import Hero from './components/Sections/Hero';
import Services from './components/Sections/Services';
import WorkshopList from './components/Sections/WorkshopList';
import Testimonials from './components/Sections/Testimonials'; // <--- Import ini
import CTA from './components/Sections/CTA';
import Footer from './components/Layout/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-mychanic-bg">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WorkshopList />
        <Testimonials /> {/* <--- Pasang di sini */}
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App