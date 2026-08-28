import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Academies from "./sections/Academies/Academies";
import Certifications from "./sections/Certifications/Certifications";
import Events from "./sections/Events/Events";

// Importa tu nueva página
import CertificationsPage from "../src/pages/CertificationsPage";
import AboutPage from "../src/pages/AboutPage";

// 1. Agrupamos tu página principal para mantener el código limpio
function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="relative z-10 overflow-hidden rounded-t-[2.5rem] bg-white shadow-[0_-20px_60px_-15px_rgba(35,25,66,0.25)]">
        <About />
        <Academies />
        <Certifications /> 
        <Events />
      </div>
    </main>
  );
}

function App() {
  return (
    // 2. Envolvemos la app en BrowserRouter
    <BrowserRouter>
      <Header />
      
      {/* 3. Definimos las rutas */}
      <Routes>
        {/* Ruta raíz (tu página principal) */}
        <Route path="/" element={<HomePage />} />
        
        {/* Ruta para la página de PersonVue */}
        <Route path="/certifications" element={<CertificationsPage />} />

        <Route path="/nosotros" element={<AboutPage/>} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;