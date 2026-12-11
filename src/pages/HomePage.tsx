import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Experience from "../components/sections/Experience";
import Projects from "../components/sections/Projects";
import BlogTeaser from "../components/sections/Blog";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <BlogTeaser />
      </main>
      <Footer />
    </>
  );
}
