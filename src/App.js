import React from "react";
import { PortfolioProvider } from "./context/PortfolioContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import OpenSource from "./components/OpenSource";
import WordPressSites from "./components/WordPressSites";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <PortfolioProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <OpenSource />
        <Projects />
        <WordPressSites />
        <Education />
        <Contact />
        <Footer />
      </div>
    </PortfolioProvider>
  );
}

export default App;
