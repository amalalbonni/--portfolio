import About from "./components/About";
import Approach from "./components/Approach";
import Contact from "./components/Contact";
import Expertise from "./components/Expertise";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import ScrollProgress from "./components/ScrollProgress";
import Work from "./components/Work";
import { MotionProvider } from "./context/MotionContext";

export default function App() {
  return (
    <MotionProvider>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="content">
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
