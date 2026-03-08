import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "WHISPER DICTATION",
    client: "Open Source",
    year: "2024",
    image: "https://opengraph.githubassets.com/1/Hassan-nizami-coding/Whisper-Dictation",
    cardClass: "bg-black/40 backdrop-blur-2xl border border-white/10 text-white rounded-3xl",
    fontClass: "font-tech tracking-tight font-bold",
    description: "A production-grade web application for speech-to-text transcription using the Whisper V3 model via the Groq API. Features a stunning, Apple-level polished UI with real-time audio visualization.",
    tags: ["React", "TypeScript", "Express", "Groq API", "Whisper V3"],
    link: "https://github.com/Hassan-nizami-coding/Whisper-Dictation"
  },
  {
    id: 2,
    title: "BLIND-AID",
    client: "Assistive Tech",
    year: "2024",
    image: "https://opengraph.githubassets.com/1/Hassan-nizami-coding/Blind-aid",
    cardClass: "bg-white/10 backdrop-blur-3xl border border-white/20 text-white rounded-[3rem]",
    fontClass: "font-minimal font-light",
    description: "An assistive technology application designed to empower visually impaired individuals, providing real-time environmental awareness and navigation assistance through advanced computer vision and audio feedback.",
    tags: ["Computer Vision", "Accessibility", "Voice Synthesis", "AI"],
    link: "https://github.com/Hassan-nizami-coding/Blind-aid"
  }
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const sections = gsap.utils.toArray('.project-panel');
    
    // Horizontal Scroll
    const scrollTween = gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        snap: 1 / (sections.length - 1),
        end: () => "+=" + wrapperRef.current?.offsetWidth
      }
    });

    // Parallax Images and Cards within panels
    sections.forEach((section: any) => {
      const img = section.querySelector('.parallax-img');
      const card = section.querySelector('.glass-project-card');
      
      gsap.to(img, {
        xPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          containerAnimation: scrollTween,
          start: "left right",
          end: "right left",
          scrub: true
        }
      });

      // Card moves at a different speed for depth
      gsap.to(card, {
        xPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          containerAnimation: scrollTween,
          start: "left right",
          end: "right left",
          scrub: true
        }
      });
    });

  }, { scope: containerRef });

  return (
    <section id="work" ref={containerRef} className="h-screen w-full overflow-hidden bg-transparent">
      <div ref={wrapperRef} className="h-full flex w-[200vw]">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="project-panel w-screen h-full flex items-center justify-center relative px-4 md:px-20 overflow-hidden hover-target"
            data-cursor-text="DRAG"
          >
            {/* Full-bleed parallax background image */}
            <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
              <div className="absolute inset-0 bg-black/40 z-10"></div> {/* Overlay to ensure text readability */}
              <img 
                src={project.image} 
                alt={project.title}
                className="parallax-img w-[130%] h-full object-cover -ml-[15%]"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Distinct Glassmorphic Card */}
            <div className={`glass-project-card relative z-20 w-full max-w-3xl p-8 md:p-16 flex flex-col gap-6 ${project.cardClass} hover-target`} data-cursor-text="READ">
              <div className="flex justify-between items-start">
                <span className="sub-text opacity-80">{project.client}</span>
                <span className="sub-text opacity-80">{project.year}</span>
              </div>
              
              <h2 
                className={`text-5xl md:text-8xl hover-target cursor-none ${project.fontClass}`}
                data-image={project.image}
              >
                {project.title}
              </h2>
              
              <p className="text-lg md:text-xl opacity-90 max-w-xl leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-3 mt-4">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs uppercase tracking-wider px-3 py-1 border border-current rounded-full opacity-80">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="mt-8">
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sub-text hover-target group flex items-center gap-2 inline-flex"
                  data-cursor-text="OPEN"
                >
                  View Repository 
                  <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
