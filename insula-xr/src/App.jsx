import React from "react";
import { Layout } from "./components/Layout";

function App() {
  return (
    // This div acts as the "background" for now.
    // In Milestone 2, a <Canvas> will live behind the Layout.
    <div className='w-full h-full bg-neuro-gradient relative'>
      <Layout>
        {/* This is a temporary UI card to test our Glassmorphism system */}
        <div className='glass-panel p-8 rounded-2xl max-w-md w-full mx-4 border-t border-insula-primary/20 pointer-events-auto'>
          <h2 className='font-display text-3xl text-white mb-2'>
            Simulate Tremor
          </h2>
          <p className='font-sans text-insula-silver/70 mb-8 font-light leading-relaxed'>
            Initialize the physics engine to visualize essential tremor
            pathology (4-12Hz).
          </p>

          <div className='grid grid-cols-2 gap-4'>
            <button className='btn-interactive bg-insula-primary text-white hover:bg-insula-primary bg-opacity-80 hover:shadow-glow-primary'>
              Initialize
            </button>
            <button className='btn-interactive bg-transparent border-insula-alert/30 text-insula-alert hover:bg-insula-alert bg-opacity-10 hover:shadow-glow-alert'>
              Diagnostics
            </button>
          </div>
        </div>
      </Layout>
    </div>
  );
}

export default App;
