import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import AnimatedBackground from "./components/AnimatedBackground";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";
import SideNav from "./components/SideNav";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="relative min-h-[100dvh] bg-bg text-fg-muted selection:bg-bg-muted selection:text-fg font-sans antialiased overflow-x-hidden transition-colors duration-300">
          <Preloader />
          <CustomCursor />
          <AnimatedBackground />
          <SideNav />
          <Navbar />
          <ScrollProgress />

          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Achievements />
            <Contact />
          </main>

          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
