import Hero from "./components/Hero";
import Story from "./components/Story";
import Releases from "./components/Releases";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Story />
      <Releases />
      <Footer />
    </main>
  );
}
