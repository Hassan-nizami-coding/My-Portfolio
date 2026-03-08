/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Cursor from './components/Cursor';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';

export default function App() {
  return (
    <main className="relative w-full min-h-screen text-white">
      <div className="bg-mesh"></div>
      <Cursor />
      <Hero />
      <Projects />
      <About />
      
      <section id="contact" className="h-screen w-full flex flex-col justify-center items-center relative px-4 hover-target" data-cursor-text="CONTACT">
        <div className="glass-panel p-16 md:p-32 rounded-[3rem] flex flex-col items-center hover-target" data-cursor-text="HIRE ME">
          <h2 className="font-serif text-6xl md:text-9xl text-center mb-8">
            LET'S TALK
          </h2>
          <div className="flex gap-8 md:gap-16 sub-text">
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=hassannzami1@gmail.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="hover-target px-8 py-4 glass-panel rounded-full hover:bg-white/10 transition-colors text-lg tracking-widest"
              data-cursor-text="SEND"
            >
              hassannzami1@gmail.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
