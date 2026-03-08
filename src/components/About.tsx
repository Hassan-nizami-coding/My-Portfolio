import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const words = gsap.utils.toArray('.reveal-word');
    const cards = gsap.utils.toArray('.reveal-card');
    const panels = gsap.utils.toArray('.glass-panel');
    
    // 1. Reveal text word by word on scroll
    gsap.fromTo(words, 
      { opacity: 0.1, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        ease: "power1.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          end: "center 40%",
          scrub: 1,
        }
      }
    );

    // 2. Reveal goal cards
    gsap.fromTo(cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cards-container",
          start: "top 80%",
          end: "bottom 80%",
          scrub: 1,
        }
      }
    );

    // 3. Dynamic Color Scheme Animation (The "Completely Opposite / Randomlike" effect)
    const colorTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 40%",
        end: "bottom 20%",
        scrub: 1,
      }
    });

    // Phase 1: Transition to Bold Burgundy & Golden Text
    colorTl.to(containerRef.current, { backgroundColor: "#4C0519", duration: 0.5 }, 0) // Deep Burgundy
           .to(panels, { backgroundColor: "rgba(0, 0, 0, 0.4)", borderColor: "rgba(251, 191, 36, 0.3)", duration: 0.5 }, 0) // Dark glass with gold border
           .to('.sub-text', { color: "#FDE68A", opacity: 0.8, duration: 0.5 }, 0) // Light Gold
           .to('.card-title', { color: "#FBBF24", duration: 0.5 }, 0) // Gold
           .to('.card-desc', { color: "#FFE4E6", opacity: 0.9, duration: 0.5 }, 0) // Rose white
           .to(words, { color: "#FBBF24", duration: 0.5 }, 0); // Gold

    // Phase 2: Text Color Cycle (Shimmering Gold Effect)
    colorTl.to(words, { color: "#F59E0B", duration: 0.5 }, 0.5) // Amber
           .to(words, { color: "#FCD34D", duration: 0.5 }, 1.0) // Bright Gold
           .to(words, { color: "#FBBF24", duration: 0.5 }, 1.5); // Back to Gold

    // Phase 3: Transition back to Dark Mode at the end
    colorTl.to(containerRef.current, { backgroundColor: "transparent", duration: 0.5 }, 2.0)
           .to(panels, { backgroundColor: "rgba(255, 255, 255, 0.05)", borderColor: "rgba(255, 255, 255, 0.1)", duration: 0.5 }, 2.0)
           .to('.sub-text', { color: "#FFFFFF", opacity: 0.7, duration: 0.5 }, 2.0)
           .to('.card-title', { color: "#00FF00", duration: 0.5 }, 2.0)
           .to('.card-desc', { color: "#FFFFFF", opacity: 0.8, duration: 0.5 }, 2.0)
           .to(words, { color: "#FFFFFF", duration: 0.5 }, 2.0);

  }, { scope: containerRef });

  const text = "My mission is to build technology that empowers people. From production-grade AI tools to assistive technologies, I merge cutting-edge engineering with accessible, human-centric design.";
  
  return (
    <section id="about" ref={containerRef} className="min-h-[150vh] w-full flex flex-col justify-center items-center relative px-4 md:px-20 py-32 hover-target transition-colors duration-300" data-cursor-text="READ">
      <div className="glass-panel p-8 md:p-16 rounded-[3rem] max-w-6xl w-full relative z-10 flex flex-col justify-center min-h-[80vh]">
        <div className="sub-text mb-12 opacity-70 tracking-widest text-white transition-colors duration-300">Vision & Goals</div>
        
        <div ref={textRef} className="font-editorial text-4xl md:text-6xl lg:text-7xl leading-tight md:leading-tight lg:leading-tight flex flex-wrap gap-x-3 gap-y-2 md:gap-x-4 md:gap-y-4">
          {text.split(' ').map((word, i) => (
            <span key={i} className="reveal-word inline-block text-white">{word}</span>
          ))}
        </div>
        
        <div className="cards-container mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-3xl reveal-card hover-target" data-cursor-text="01">
            <h3 className="card-title font-tech text-2xl font-bold mb-4 text-[#00FF00] transition-colors duration-300">01. ACCESSIBILITY</h3>
            <p className="card-desc font-mono text-sm opacity-80 leading-relaxed text-white transition-colors duration-300">
              Building tools like Blind-aid to break down barriers and empower visually impaired individuals through advanced computer vision and audio feedback.
            </p>
          </div>
          
          <div className="glass-panel p-8 rounded-3xl reveal-card hover-target" data-cursor-text="02">
            <h3 className="card-title font-tech text-2xl font-bold mb-4 text-[#00FF00] transition-colors duration-300">02. PERFORMANCE</h3>
            <p className="card-desc font-mono text-sm opacity-80 leading-relaxed text-white transition-colors duration-300">
              Developing production-grade, high-speed applications utilizing advanced models like Whisper V3 to deliver seamless, real-time user experiences.
            </p>
          </div>
          
          <div className="glass-panel p-8 rounded-3xl reveal-card hover-target" data-cursor-text="03">
            <h3 className="card-title font-tech text-2xl font-bold mb-4 text-[#00FF00] transition-colors duration-300">03. INNOVATION</h3>
            <p className="card-desc font-mono text-sm opacity-80 leading-relaxed text-white transition-colors duration-300">
              Continuously exploring the intersection of AI, accessibility, and modern web architecture to solve real-world problems with elegant code.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
