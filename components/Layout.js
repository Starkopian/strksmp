import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, bgImage = null }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--dark-bg)] grid-bg noise relative">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(57,255,20,0.04)_0%,transparent_70%)]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(191,0,255,0.04)_0%,transparent_70%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(57,255,20,0.02)_0%,transparent_70%)]" />
      </div>
      <Navbar />
      <main className="flex-1 relative z-10 pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}
