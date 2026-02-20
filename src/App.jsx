import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import About from "./Pages/About";
import Experience from "./Pages/Experience";
import Portfolio from "./Pages/Portfolio";
import Service from "./Pages/Service";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Service />
      <Portfolio />
      <Experience />
    </>
  );
}

export default App;
