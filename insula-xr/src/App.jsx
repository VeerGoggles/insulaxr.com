import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { XR, createXRStore } from "@react-three/xr";
import { Layout } from "./components/Layout";
import { NeuralScene } from "./components/NeuralScene";
import { TremorArm } from "./components/TremorArm";

// 1. Create the XR Store (Configures WebXR session)
const store = createXRStore({
  // Request high refresh rate for medical precision
  frameRate: "high",
  // Enable hand tracking if available
  hand: { enabled: true },
  controller: { enabled: true },
});

function App() {
  return (
    <div className='w-full h-full relative bg-insula-depth'>
      {/* 2D Overlay */}
      <Layout>
        <div className='glass-panel p-8 rounded-2xl max-w-md w-full mx-4 border-t border-insula-primary/20 pointer-events-auto backdrop-blur-xl text-center'>
          <h2 className='font-display text-3xl text-white mb-2'>
            Tremor Engine
          </h2>
          <p className='font-sans text-insula-silver/70 mb-6 font-light text-sm'>
            Visualizing 8Hz Essential Tremor using analytic Inverse Kinematics.
            Enter VR to map this to your physical arm.
          </p>

          {/* 2. The "Enter VR" Button */}
          <button
            onClick={() => store.enterVR()}
            className='btn-interactive bg-insula-primary text-white w-full py-4 font-bold text-lg shadow-glow-primary hover:scale-105 transform transition-transform'
          >
            ENTER IMMERSION
          </button>
        </div>
      </Layout>

      {/* 3D Scene */}
      <div className='absolute inset-0 z-0'>
        <Canvas
          camera={{ position: [0, 1.6, 2], fov: 50 }} // Eye level for desktop debugging
          gl={async (props) => {
            const renderer = new THREE.WebGPURenderer(props);
            await renderer.init();
            return renderer;
          }}
        >
          {/* 3. Wrap scene in XR */}
          <XR store={store}>
            <Suspense fallback={null}>
              <NeuralScene />
              {/* The Medical Simulation Component */}
              <TremorArm />
            </Suspense>
          </XR>
        </Canvas>
      </div>
    </div>
  );
}

export default App;
