import React from "react";

export const Layout = ({ children }) => {
  return (
    // The outer container sits *on top* of the canvas (z-10)
    <div className='absolute inset-0 flex flex-col pointer-events-none z-10'>
      {/* Top Bar: Brand Identity */}
      <header className='flex justify-between items-start p-8'>
        <div className='pointer-events-auto'>
          <div className='flex items-center gap-3'>
            {/* CSS-only version of the Logo for the DOM layer */}
            <div className='w-10 h-10 relative'>
              <div className='absolute inset-0 bg-insula-primary bg-opacity-30 rounded-full animate-pulse'></div>
              <div className='absolute inset-2 bg-insula-primary rounded-full flex items-center justify-center font-display font-bold text-white text-lg'>
                i
              </div>
            </div>
            <div>
              <h1 className='font-display font-bold text-2xl tracking-[0.2em] text-white leading-none'>
                INSULA <span className='text-insula-primary'>XR</span>
              </h1>
              <p className='font-sans text-xs text-insula-silver/60 tracking-wider uppercase mt-1'>
                Empathy, Engineered
              </p>
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className='glass-panel px-4 py-2 rounded-full flex items-center gap-3 pointer-events-auto'>
          <div className='relative flex h-3 w-3'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-insula-accent opacity-75'></span>
            <span className='relative inline-flex rounded-full h-3 w-3 bg-insula-accent'></span>
          </div>
          <span className='font-mono text-xs text-insula-accent tracking-widest'>
            SYSTEM ONLINE
          </span>
        </div>
      </header>

      {/* Middle: The "Viewport" (Where 3D content is visible) */}
      <main className='flex-grow flex items-center justify-center pointer-events-none'>
        {/* We pass children here (like modal overlays or centered text) */}
        {children}
      </main>

      {/* Bottom Bar: Controls / Context */}
      <footer className='p-8 flex justify-between items-end opacity-60 hover:opacity-100 transition-opacity duration-500 pointer-events-auto'>
        <div className='text-xs font-mono text-insula-silver/40'>
          <p>TREMOR_ENGINE: V.0.1.0</p>
          <p>WEBRTC: DISCONNECTED</p>
        </div>
        <div className='text-right'>
          <p className='font-display text-insula-silver/60 text-sm tracking-widest'>
            READY PLAYER ONE
          </p>
        </div>
      </footer>
    </div>
  );
};
