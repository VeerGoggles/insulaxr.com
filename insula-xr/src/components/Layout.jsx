import React from "react";

export const Layout = ({ children }) => {
  return (
    // Ensure z-index is above the canvas (which will be z-0)
    <div className='absolute inset-0 flex flex-col pointer-events-none z-10'>
      {/* Top Bar */}
      <header className='flex justify-between items-start p-8'>
        <div className='pointer-events-auto select-none'>
          <div className='flex items-center gap-4'>
            {/* Use the actual brand asset */}
            <img
              src='/images/logo-large.png'
              alt='Insula XR Logo'
              className='h-12 w-auto object-contain drop-shadow-[0_0_15px_rgba(108,92,231,0.5)]'
            />
            <div className='hidden md:block'>
              <h1 className='font-display font-bold text-2xl tracking-[0.2em] text-insula-primary leading-none'>
                INSULA<span className='text-white font-thin'>XR</span>
              </h1>
              <p className='font-sans text-xs font-bold text-insula-accent/60 tracking-wider uppercase mt-1'>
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
            NEURAL ENGINE ACTIVE
          </span>
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className='flex-grow flex items-center justify-center pointer-events-none'>
        {children}
      </main>

      {/* Footer */}
      <footer className='p-8 flex justify-between items-end opacity-60 text-xs font-mono text-insula-silver/40'>
        <p>UNIT: PROTOTYPE_002</p>
        <p className='tracking-widest'>R3F // WEBXR // TAILWIND</p>
      </footer>
    </div>
  );
};
