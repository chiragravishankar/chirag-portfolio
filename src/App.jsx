import MenuBar from "./components/MenuBar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Work from "./components/Work";
import Building from "./components/Building";
import Events from "./components/Events";
import { Skills, Beyond, Contact, Footer } from "./components/Extras";
import { useTheme } from "./hooks";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <MenuBar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Stats />
        <About />
        <Work />
        <Building />
        <Events />
        <Skills />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
