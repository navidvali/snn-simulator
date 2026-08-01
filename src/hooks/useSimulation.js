import { useRef, useEffect, useState } from 'react';
import { LIFNeuron } from '../models/LIFNeuron';
import { ALIFNeuron } from '../models/ALIFNeuron';
import { EIFNeuron } from '../models/EIFNeuron';
import { QIFNeuron } from '../models/QIFNeuron';
import { IzhikevichNeuron } from '../models/IzhikevichNeuron';

export function useSimulation(selectedModel) {
  
const [params, setParams] = useState({
    // Standard Models
    vRest: -70, vTh: -10, vReset: -80, R: 10, C: 2, tRef: 2, tauW: 100, a: 0.1, b: 0.2, deltaT: 2, thetaRh: -55, a0: 0.1, uC: -50, impulse: 45,
    // Izhikevich Exact Table Parameters
    izhA: 0.02, izhB: 0.2, izhC: -65, izhD: 8, 
    vInit: -65, uInit: -13, vThIzh: 30, vMin: -100, 
    consistent_integration: true, high_precision: false // <--- Added high_precision
  });

  const getNeuronEngine = () => {
    if (selectedModel === 'alif') return new ALIFNeuron();
    if (selectedModel === 'eif') return new EIFNeuron();
    if (selectedModel === 'qif') return new QIFNeuron();
    if (selectedModel === 'izhikevich') return new IzhikevichNeuron(params);
    return new LIFNeuron();
  };

  const neuronRef = useRef(getNeuronEngine());
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false); 
  const pulseRef = useRef(0);
  
  const triggerPulse = () => { pulseRef.current = params.impulse; };
  const [currentVm, setCurrentVm] = useState(-70);
  const dataRef = useRef(Array(500).fill(-70)); 
  const animationRef = useRef(null);

const getFixedPoints = () => {
    if (selectedModel === 'eif') {
      const f = (u) => -(u - params.vRest) / params.R + (params.deltaT / params.R) * Math.exp((u - params.thetaRh) / params.deltaT) + current;
      if (f(params.thetaRh) > 0) return { stable: null, unstable: null }; 
      let lowS = -1000, highS = params.thetaRh;
      for (let i = 0; i < 60; i++) { let mid = (lowS + highS) / 2; if (f(mid) > 0) lowS = mid; else highS = mid; }
      let lowU = params.thetaRh, highU = 1000;
      for (let i = 0; i < 60; i++) { let mid = (lowU + highU) / 2; if (f(mid) > 0) highU = mid; else lowU = mid; }
      return { stable: (lowS + highS) / 2, unstable: (lowU + highU) / 2 };
    }
    
    if (selectedModel === 'qif') {
      const RI = params.R * current;
      const a = params.a0;
      const b = -params.a0 * (params.vRest + params.uC);
      const c = params.a0 * params.vRest * params.uC + RI;
      const discriminant = b * b - 4 * a * c;
      if (discriminant < 0) return { stable: null, unstable: null };
      return { stable: (-b - Math.sqrt(discriminant)) / (2 * a), unstable: (-b + Math.sqrt(discriminant)) / (2 * a) };
    }

    // --- NEW: Calculate the True Dynamic Threshold for Izhikevich ---
    if (selectedModel === 'izhikevich') {
      const a = 0.04;
      const b = 5;
      
      // Note: We use the current U value (from the neuronRef) because the threshold moves dynamically!
      // If the neuron hasn't mounted yet, fallback to the initial U value.
      const currentU = neuronRef.current ? neuronRef.current.u : params.uInit;
      
      const c = 140 - currentU + current;
      
      const discriminant = b * b - 4 * a * c;
      
      // If discriminant is < 0, the neuron is firing autonomously (bifurcation)
      if (discriminant < 0) return { stable: null, unstable: null };
      
      // The positive root is the Unstable Dynamic Threshold
      const unstable = (-b + Math.sqrt(discriminant)) / (2 * a);
      // The negative root is the stable resting equilibrium point
      const stable = (-b - Math.sqrt(discriminant)) / (2 * a);
      
      return { stable, unstable };
    }

    return { stable: null, unstable: null };
  };

  const { stable: stablePoint, unstable: unstablePoint } = getFixedPoints();
  // Reset neuron when model changes
  useEffect(() => {
    neuronRef.current = getNeuronEngine();
    const startV = selectedModel === 'izhikevich' ? params.vInit : params.vRest;
    dataRef.current = Array(500).fill(startV);
    setCurrentVm(startV);
  }, [selectedModel]);

  useEffect(() => {
    if (isPaused) return; 
    let lastUiUpdateTime = 0;

    const loop = (timestamp) => {
      const totalCurrent = current + pulseRef.current;
      const result = neuronRef.current.update(totalCurrent, params);
      pulseRef.current = 0; 
      
      const spikeVal = selectedModel === 'izhikevich' ? params.vThIzh : 20;
      dataRef.current.push(result.spiked ? spikeVal : result.v); 
      
      if (dataRef.current.length > 500) dataRef.current.shift();

      if (timestamp - lastUiUpdateTime > 50) {
        setCurrentVm(result.v);
        lastUiUpdateTime = timestamp;
      }
      animationRef.current = requestAnimationFrame(loop);
    };
    
    animationRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationRef.current);
  }, [current, params, isPaused, selectedModel]);

  return { current, setCurrent, params, setParams, currentVm, dataRef, isPaused, setIsPaused, triggerPulse, stablePoint, unstablePoint }; 
}