import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Servicios from './components/Servicios';
import Planes from './components/Planes';
import Contacto from './components/Contacto';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="grow">
        <Hero />
        <Servicios />
        <Planes />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}

export default App;
