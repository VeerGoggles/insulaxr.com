import React, { Suspense, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, Stars, Text } from "@react-three/drei";
import { NeuralScene } from "./components/NeuralScene";
import { InsulaLogo } from "./components/InsulaLogo";

// --- The 3D Scene ---
const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.5} color='#11001C' />
      <pointLight position={[-10, 5, -10]} intensity={2} color='#8A2BE2' />
      <spotLight
        position={[10, 10, 10]}
        intensity={2}
        color='#00F5DC'
        castShadow
      />
      <Environment preset='city' background={false} />
      <Stars radius={50} count={2000} factor={3} fade speed={0.5} />

      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <group scale={1.2}>
          <InsulaLogo />
        </group>
      </Float>
    </>
  );
};

export default function ComingSoon() {
  const [state, handleSubmit] = useForm("mqeeznja");
  const [email, setEmail] = useState("");

  return (
    <div className='relative w-full h-screen bg-insula-indigo overflow-hidden selection:bg-bio-teal selection:text-insula-indigo'>
      {/* 3D Background Layer */}
      <div className='absolute inset-0 z-0'>
        <Canvas gl={{ antialias: true, toneMappingExposure: 1.2 }}>
          <Suspense fallback={null}>
            <Scene>
              <NeuralScene />
            </Scene>
          </Suspense>
        </Canvas>
      </div>

      {/* HTML Content Overlay */}
      <div className='absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none'>
        {/* Main Content Container */}
        <div className='pointer-events-auto text-center space-y-8 p-10 max-w-2xl mx-4'>
          {/* Brand Header */}
          <div className='space-y-4'>
            <h1 className='text-6xl md:text-8xl font-sans font-bold text-white tracking-tighter mix-blend-overlay opacity-90'>
              INSULA<span className='text-bio-teal'>XR</span>
            </h1>

            {/* THE TAGLINE */}
            <div className='flex flex-col items-center space-y-2'>
              <p className='text-2xl md:text-3xl text-cortex-silver font-light tracking-[0.2em] uppercase border-b border-bio-teal/30 pb-2'>
                Empathy, Engineered
              </p>
              <p className='text-synaptic-violet font-mono text-xs animate-pulse'>
                SYSTEM INITIALIZING...
              </p>
            </div>
          </div>

          {/* Value Prop */}
          <div className='glass-panel p-8 rounded-2xl border border-white/10 bg-insula-indigo/30 backdrop-blur-md shadow-neon-violet'>
            <p className='text-cortex-silver text-lg font-light leading-relaxed'>
              Bridging the gap between{" "}
              <strong className='text-white'>computation</strong>
              <br />
              and <strong className='text-white'>consciousness.</strong>
            </p>
          </div>

          {/* Interactive Form Section */}
          <div className='pt-4 h-24'>
            {state.succeeded ? (
              // SUCCESS STATE (Triggered by Formspree)
              <div className='animate-fade-in flex flex-col items-center space-y-2'>
                <div className='text-bio-teal font-mono text-xl tracking-widest border border-bio-teal rounded-full px-6 py-2 bg-bio-teal/10 shadow-neon-teal'>
                  EMAIL REGISTERED
                </div>
                <p className='text-cortex-silver/50 text-xs'>
                  Protocol initiated. Stay tuned...
                </p>
              </div>
            ) : (
              // INPUT FORM
              <form
                onSubmit={handleSubmit}
                className='flex flex-col md:flex-row gap-4 justify-center items-center'
              >
                <input
                  id='email'
                  type='email'
                  name='email' // 'name' attribute is REQUIRED for Formspree
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={state.submitting}
                  placeholder='ENTER_EMAIL'
                  className='bg-black/20 border border-cortex-silver/20 text-bio-teal placeholder-cortex-silver/30 px-6 py-3 rounded-full w-full md:w-64 focus:outline-none focus:border-bio-teal focus:shadow-neon-teal transition-all font-mono text-sm disabled:opacity-50'
                  required
                />

                {/* Formspree Error Message (Optional but good practice) */}
                <ValidationError
                  prefix='Email'
                  field='email'
                  errors={state.errors}
                  className='absolute -bottom-6 text-pink-matter text-xs font-mono'
                />

                <button
                  type='submit'
                  disabled={state.submitting}
                  className='bg-bio-teal text-insula-indigo font-bold px-8 py-3 rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-neon-teal font-mono text-sm tracking-wider disabled:bg-cortex-silver disabled:cursor-not-allowed min-w-[160px]'
                >
                  {state.submitting ? "ENCRYPTING..." : "REQUEST ACCESS"}
                </button>
              </form>
            )}
          </div>
        </div>
        {/* Footer */}
        <div className='absolute bottom-8 text-center pointer-events-auto'>
          <a
            href='mailto:contact@insulaxr.com'
            className='text-cortex-silver/30 text-xs font-mono tracking-widest hover:text-bio-teal transition-colors'
          >
            EARLY CONTACT PROTOCOL
          </a>
          <p className='text-cortex-silver/10 text-[10px] mt-2 font-mono'>
            EST. 2025 // PROVIDENCE, RI
          </p>
        </div>
      </div>
    </div>
  );
}
