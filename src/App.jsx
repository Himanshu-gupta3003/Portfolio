import React, { Suspense } from "react";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Projects from "./Components/Projects";
import Resume from "./Components/Resume";
import Skills from "./Components/Skills";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">Himanshu Gupta</h1>
          <nav className="space-x-4 hidden md:block">
            <a href="#about" className="hover:underline">About</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#resume" className="hover:underline">Resume</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-50 to-white py-16">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-3">Front-end Developer</h2>
            <p className="text-lg leading-relaxed mb-4">
              I build fast, accessible web apps with delightful UX. I specialize in React, modern toolchains, and responsive design.
            </p>
            <a href="#projects" className="inline-block px-5 py-3 bg-indigo-600 text-white rounded">
              See my work
            </a>
          </div>
          <div className="w-48 h-48 rounded-full overflow-hidden shadow-xl flex-shrink-0">
            <img
              src="/me.jpg"
              alt="Your avatar"
              className="avatar "
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Lazy load sections */}
      <Suspense fallback={<div className="py-12 text-center">Loading...</div>}>
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="max-w-6xl mx-auto p-4 text-sm text-center">
          © {new Date().getFullYear()} Your Name — Built with React + Vite
        </div>
      </footer>
    </div>
  );
}
