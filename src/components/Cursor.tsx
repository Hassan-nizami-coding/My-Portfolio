import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [hoverImage, setHoverImage] = useState<string | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  useGSAP(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power2.out',
        opacity: 1
      });
    };

    const onMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverTarget = target.closest('.hover-target') as HTMLElement;
      
      if (hoverTarget) {
        setIsHovering(true);
        const image = hoverTarget.getAttribute('data-image');
        if (image) {
          setHoverImage(image);
          gsap.to(cursor, {
            width: 200,
            height: 200,
            backgroundColor: 'transparent',
            border: 'none',
            duration: 0.4,
            ease: 'power3.out'
          });
        } else {
          setHoverImage(null);
          gsap.to(cursor, {
            width: 64,
            height: 64,
            backgroundColor: 'currentColor',
            border: 'none',
            duration: 0.3,
            ease: 'power3.out'
          });
        }
      }
    };

    const onMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.hover-target')) {
        setIsHovering(false);
        setHoverImage(null);
        gsap.to(cursor, {
          width: 32,
          height: 32,
          backgroundColor: 'transparent',
          border: '2px solid currentColor',
          duration: 0.3,
          ease: 'power3.out'
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseEnter);
    document.addEventListener('mouseout', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseEnter);
      document.removeEventListener('mouseout', onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 flex items-center justify-center overflow-hidden transition-colors duration-300 ${isHovering && !hoverImage ? 'mix-blend-difference bg-white' : 'border-2 border-current'}`}
      style={{ width: 32, height: 32, willChange: 'transform, width, height' }}
    >
      {hoverImage && (
        <img
          src={hoverImage}
          alt="Preview"
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
}
