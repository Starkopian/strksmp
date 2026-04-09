import { useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

// Custom cursor — smooth dot + trailing ring
function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Track ring position for lerp
    let ringX = 0, ringY = 0;
    let mouseX = 0, mouseY = 0;
    let raf;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Dot is instant
      dot.style.left  = `${mouseX}px`;
      dot.style.top   = `${mouseY}px`;
    };

    // Lerp ring toward mouse — creates trail
    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top  = `${ringY}px`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onDown = () => {
      dot.classList.add('cursor--click');
      ring.classList.add('cursor--click');
    };
    const onUp = () => {
      dot.classList.remove('cursor--click');
      ring.classList.remove('cursor--click');
    };

    // Hover on interactive elements
    const addHover = () => {
      dot.classList.add('cursor--hover');
      ring.classList.add('cursor--hover');
    };
    const removeHover = () => {
      dot.classList.remove('cursor--hover');
      ring.classList.remove('cursor--hover');
    };
    const bindHovers = () => {
      document.querySelectorAll('a,button,[role="button"],[data-cursor="hover"]').forEach(el => {
        el.addEventListener('mouseenter', addHover);
        el.addEventListener('mouseleave', removeHover);
      });
    };
    bindHovers();

    // Re-bind on DOM mutations (for dynamically rendered elements)
    const observer = new MutationObserver(bindHovers);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--dark-bg)] grid-bg noise relative">
      <CustomCursor />

      {/* Ambient background blobs — fixed, behind everything */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute top-[-15%] left-[-8%] w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle,rgba(57,255,20,0.05) 0%,transparent 70%)' }} />
        <div className="absolute bottom-[-15%] right-[-8%] w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle,rgba(191,0,255,0.05) 0%,transparent 70%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{ background: 'radial-gradient(circle,rgba(0,245,255,0.015) 0%,transparent 70%)' }} />
      </div>

      <Navbar />

      {/* pt-20 accounts for fixed navbar height */}
      <main className="flex-1 relative z-10 pt-20 w-full">
        {children}
      </main>

      <Footer />
    </div>
  );
}
