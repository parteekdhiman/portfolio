import Hero from "@/components/Hero";
import About from "@/components/About";
import SolarProfile from "@/components/SolarProfile";
import Stats from "@/components/Stats";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
// import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";
import ScrollToTop from "@/components/ScrollToTop";

const Index = () => {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <SolarProfile />
      <About />
      <Stats />
      <Skills />
      <Projects />
      {/* <Testimonials /> */}
      <Contact />
      <ScrollToTop />
      
      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 Software Engineer Portfolio. Built with passion and code.</p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
