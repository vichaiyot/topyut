import About from "./components/About";
import Hero from "./components/Hero";
import Platforms from "./components/Platforms";
import Qualification from "./components/Qualification";
import Submit from "./components/Submit";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Platforms />
      <Qualification/>
      <Submit/>
      <Footer />
    </>
  );
}

