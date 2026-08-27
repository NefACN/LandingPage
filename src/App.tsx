import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Academies from "./sections/Academies/Academies";
import Certifications from "./sections/Certifications/Certifications";
import Events from "./sections/Events/Events";

function App() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <div className="relative z-10 overflow-hidden rounded-t-[2.5rem] bg-white shadow-[0_-20px_60px_-15px_rgba(35,25,66,0.25)]">
          <About />
          <Academies />
          <Certifications />
          <Events />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;