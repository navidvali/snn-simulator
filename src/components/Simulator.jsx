import { useState } from 'react';
import Controls from './Controls';
import Oscilloscope from './Oscilloscope';
import ModelExplanation from './ModelExplanation';
import { useSimulation } from '../hooks/useSimulation';

export default function Simulator() {
  const [selectedModel, setSelectedModel] = useState('lif');
  
  const { 
    current, setCurrent, params, setParams, currentVm, 
    dataRef, isPaused, setIsPaused, triggerPulse, 
    stablePoint, unstablePoint // Extracted both points
  } = useSimulation(selectedModel);

  return (
    <div className="simulator-container">
      <header><h1>Spiking Neuron Simulator</h1></header>
      
      <div className="dashboard-layout">
        <div className="oscilloscope-panel">
          <Oscilloscope 
            dataRef={dataRef} currentVm={currentVm} vTh={params.vTh} 
            isPaused={isPaused} setIsPaused={setIsPaused}
            stablePoint={stablePoint} unstablePoint={unstablePoint}
            selectedModel={selectedModel} params={params}
          />
        </div>
        
        <div className="controls-panel">
          <Controls 
            current={current} setCurrent={setCurrent} params={params} setParams={setParams}
            selectedModel={selectedModel} setSelectedModel={setSelectedModel} triggerPulse={triggerPulse}
          />
        </div>
      </div>
      <ModelExplanation selectedModel={selectedModel} />
    </div>
  );
}