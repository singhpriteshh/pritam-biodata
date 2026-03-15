import Navbar from './components/Navbar';
import LanguagePopup from './components/LanguagePopup';
import Hero from './components/Hero';
import About from './components/About';
import Professional from './components/Professional';
import Education from './components/Education';
import Family from './components/Family';
import Contact from './components/Contact';
import Footer from './components/Footer';
// import DownloadPDF from './components/DownloadPDF';

function App() {
  return (
    <div className="app-layout">
      <LanguagePopup />
      <main className="main-content">
        <Navbar />
        <Hero />
        <Professional />
        <Education />
        <About />
        <Family />
        <Contact />
        {/* <DownloadPDF /> */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
