import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const textRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Text Distortion on Scroll
    const text = textRef.current;
    if (!text) return;

    let proxy = { skew: 0 },
        skewSetter = gsap.quickSetter(text, "skewY", "deg"),
        clamp = gsap.utils.clamp(-20, 20);

    ScrollTrigger.create({
      onUpdate: (self) => {
        let skew = clamp(self.getVelocity() / -300);
        if (Math.abs(skew) > Math.abs(proxy.skew)) {
          proxy.skew = skew;
          gsap.to(proxy, {
            skew: 0,
            duration: 0.8,
            ease: "power3",
            overwrite: true,
            onUpdate: () => skewSetter(proxy.skew)
          });
        }
      }
    });

    // Parallax effect
    gsap.to(text, {
      yPercent: 40,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

  }, { scope: containerRef });

  return (
    <section id="home" ref={containerRef} className="h-screen w-full flex flex-col justify-center items-center relative px-4 hover-target" data-cursor-text="SCROLL">
      {/* Glassmorphic Header */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-7xl glass-panel rounded-full px-6 md:px-8 py-4 flex justify-between items-center">
        <a href="#home" className="font-tech font-bold tracking-widest text-sm md:text-lg hover-target" data-cursor-text="HOME">PORTFOLIO.</a>
        <nav className="flex gap-4 md:gap-8 sub-text text-xs md:text-sm">
          <a href="#work" className="hover-target hover:text-white/70 transition-colors" data-cursor-text="WORK">Work</a>
          <a href="#about" className="hover-target hover:text-white/70 transition-colors" data-cursor-text="READ">About</a>
          <a href="#contact" className="hover-target hover:text-white/70 transition-colors" data-cursor-text="HIRE">Contact</a>
        </nav>
      </header>
      
      <h1 ref={textRef} className="massive-text text-center leading-none z-10 hover-target drop-shadow-2xl flex flex-col items-center" data-cursor-text="HELLO" style={{ transformOrigin: "center center" }}>
        <span className="text-3xl md:text-5xl font-mono tracking-widest text-[#00FF00] mb-4 block opacity-80">HASSAN NIZAMI</span>
        CREATIVE<br/>ENGINEER
      </h1>
      
      <div className="absolute bottom-12 left-8 md:left-16 sub-text max-w-xs glass-panel p-6 rounded-2xl hover-target" data-cursor-text="INFO">
        Crafting digital experiences with code, motion, and glass.
      </div>
      <a href="#work" className="absolute bottom-12 right-8 md:right-16 sub-text animate-pulse hover-target" data-cursor-text="DOWN">
        Scroll to explore ↓
      </a>
    </section>
  );
}
