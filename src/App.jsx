// import components mk dak (page)
import { Navbar } from "./layout/Navbar";
import { Hero } from "./section/Hero";
import { About } from "./section/About";
import { Education } from "./section/Education";
import { Experience } from "./section/Experience";
import { Project } from "./section/Project";
import { RemoteWork } from "./section/RemoteWork";
import { Service } from "./section/Service";
import { Skills } from "./section/Skills";
import { Contact } from "./section/Contact";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Project />
        <Service />
        <RemoteWork />
        <Contact />
      </main>
    </div>
  );
}

export default App;