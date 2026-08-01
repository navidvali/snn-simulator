export default function Controls({ current, setCurrent, params, setParams, selectedModel, setSelectedModel, triggerPulse }) {
  
  const handleParamChange = (e) => {
    const { name, value, type, checked } = e.target;
    setParams(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : parseFloat(value) }));
  };

  const handlePresetChange = (e) => {
    const preset = e.target.value;
    if (!preset) return;

    let baseParams = { vRest: -70, vTh: -10, vReset: -80, R: 10, C: 2, tRef: 2, tauW: 100, a: 0.1, b: 0.2, deltaT: 2, thetaRh: -55, a0: 0.1, uC: -50, impulse: 35, izhA: 0.02, izhB: 0.2, izhC: -65, izhD: 8, vInit: -65, uInit: -13, vThIzh: 30, vMin: -100, consistent_integration: true, high_precision: false };

    switch (preset) {
      case 'lif-tonic': setCurrent(2.0); setParams({ ...baseParams, vTh: -55, a: 0, b: 0 }); break;
      case 'alif-sfa': setCurrent(3.0); setParams({ ...baseParams, vTh: -55 }); break;
      case 'alif-tonic': setCurrent(2.0); setParams({ ...baseParams, vTh: -55, a: 0, b: 0 }); break;
      case 'eif-sub-pulse': setCurrent(0.0); setParams({ ...baseParams, vReset: -70, impulse: 35 }); break;
      case 'eif-supra-pulse': setCurrent(0.0); setParams({ ...baseParams, vReset: -70, impulse: 45 }); break;
      case 'eif-sub-step': setCurrent(1.1); setParams({ ...baseParams, vReset: -70 }); break;
      case 'eif-supra-step': setCurrent(1.5); setParams({ ...baseParams, vReset: -70 }); break;
      case 'qif-sub-pulse': setCurrent(0.0); setParams({ ...baseParams, vReset: -70, impulse: 35 }); break;
      case 'qif-supra-pulse': setCurrent(0.0); setParams({ ...baseParams, vReset: -70, impulse: 45 }); break;
      case 'qif-sub-step': setCurrent(0.8); setParams({ ...baseParams, vReset: -70 }); break;
      case 'qif-supra-step': setCurrent(1.2); setParams({ ...baseParams, vReset: -70 }); break;
      
      // Izhikevich Presets
      case 'izh-tonicSpiking': setCurrent(14); setParams({ ...baseParams, izhA: 0.02, izhB: 0.2, izhC: -65, izhD: 6, vInit: -70, uInit: -14 }); break;
      case 'izh-phasicSpiking': setCurrent(0.5); setParams({ ...baseParams, izhA: 0.02, izhB: 0.25, izhC: -65, izhD: 6, vInit: -64, uInit: -16 }); break;
      case 'izh-tonicBursting': setCurrent(15); setParams({ ...baseParams, izhA: 0.02, izhB: 0.2, izhC: -50, izhD: 2, vInit: -70, uInit: -14 }); break;
      case 'izh-phasicBursting': setCurrent(0.6); setParams({ ...baseParams, izhA: 0.02, izhB: 0.25, izhC: -55, izhD: 0.05, vInit: -64, uInit: -16 }); break;
      case 'izh-mixedMode': setCurrent(10); setParams({ ...baseParams, izhA: 0.02, izhB: 0.2, izhC: -55, izhD: 4, vInit: -70, uInit: -14 }); break;
      case 'izh-sfa': setCurrent(30); setParams({ ...baseParams, izhA: 0.01, izhB: 0.2, izhC: -65, izhD: 8, vInit: -70, uInit: -14 }); break;
      case 'izh-class1': setCurrent(1); setParams({ ...baseParams, izhA: 0.02, izhB: -0.1, izhC: -55, izhD: 6, vInit: -60, uInit: -6 }); break;
      case 'izh-class2': setCurrent(1.5); setParams({ ...baseParams, izhA: 0.2, izhB: 0.26, izhC: -65, izhD: 0, vInit: -64, uInit: -16.64 }); break;
      case 'izh-spikeLatency': setCurrent(7); setParams({ ...baseParams, izhA: 0.02, izhB: 0.2, izhC: -65, izhD: 6, vInit: -70, uInit: -14 }); break;
      case 'izh-subOscillations': setCurrent(2); setParams({ ...baseParams, izhA: 0.05, izhB: 0.26, izhC: -60, izhD: 0, vInit: -62, uInit: -16 }); break;
      case 'izh-resonator': setCurrent(0.1); setParams({ ...baseParams, izhA: 0.1, izhB: 0.26, izhC: -60, izhD: -1, vInit: -62, uInit: -16 }); break;
      case 'izh-integrator': setCurrent(9); setParams({ ...baseParams, izhA: 0.02, izhB: -0.1, izhC: -55, izhD: 6, vInit: -60, uInit: -6 }); break;
      case 'izh-reboundSpike': setCurrent(-15); setParams({ ...baseParams, izhA: 0.03, izhB: 0.25, izhC: -60, izhD: 4, vInit: -64, uInit: -16 }); break;
      case 'izh-reboundBurst': setCurrent(-15); setParams({ ...baseParams, izhA: 0.03, izhB: 0.25, izhC: -52, izhD: 0, vInit: -64, uInit: -16 }); break;
      case 'izh-threshVariability': setCurrent(1); setParams({ ...baseParams, izhA: 0.03, izhB: 0.25, izhC: -60, izhD: 4, vInit: -64, uInit: -16 }); break;
      case 'izh-bistability': setCurrent(0.24); setParams({ ...baseParams, izhA: 0.1, izhB: 0.26, izhC: -60, izhD: 0, vInit: -61, uInit: -16 }); break;
      case 'izh-dap': setCurrent(20); setParams({ ...baseParams, izhA: 1, izhB: 0.2, izhC: -60, izhD: -21, vInit: -70, uInit: -14 }); break;
      case 'izh-accommodation': setCurrent(0); setParams({ ...baseParams, izhA: 0.02, izhB: 1, izhC: -55, izhD: 4, vInit: -65, uInit: -16 }); break;
      case 'izh-inhibitionSpiking': setCurrent(80); setParams({ ...baseParams, izhA: -0.02, izhB: -1, izhC: -60, izhD: 8, vInit: -63.8, uInit: 63.8 }); break;
      case 'izh-inhibitionBursting': setCurrent(80); setParams({ ...baseParams, izhA: -0.026, izhB: -1, izhC: -45, izhD: 0, vInit: -63.8, uInit: 63.8 }); break;
      case 'izh-chaos': setCurrent(-99); setParams({ ...baseParams, izhA: 0.2, izhB: 2, izhC: -56, izhD: -16, vInit: -64, uInit: -16 }); break;
      default: break;
    }
    e.target.value = "";
    e.target.blur(); 
  };

  const maxI = selectedModel === 'izhikevich' ? 100 : 3;
  const minI = selectedModel === 'izhikevich' ? -100 : 0;
  const stepI = selectedModel === 'izhikevich' ? 0.5 : 0.05;

  return (
    <div className="card controls scrollable-card">
      <h2>Controls</h2>
      
      <div className="control-group">
        <label>Models</label>
        <select className="model-dropdown" value={selectedModel} onChange={(e) => { setSelectedModel(e.target.value); setCurrent(0); }}>
          <option value="lif">Leaky Integrate-and-Fire (LIF)</option>
          <option value="alif">Adaptive LIF (ALIF)</option>
          <option value="eif">Exponential LIF (EIF)</option>
          <option value="qif">Quadratic LIF (QIF)</option>
          <option value="izhikevich">Izhikevich Model</option>
        </select>
      </div>

      <div className="control-group slider-container">
        <label>Injected Current (I)</label>
        <div className="slider-wrapper">
          <input type="range" min={minI} max={maxI} step={stepI} value={current} onChange={(e) => setCurrent(parseFloat(e.target.value))} className="vertical-slider" />
        </div>
        <div className="current-controls-row">
          <span className="value-display">{current.toFixed(2)} nA</span>
          <button className="icon-btn pulse-icon-btn" onClick={triggerPulse} title="Inject 1ms Pulse">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
          </button>
        </div>
      </div>

      <div className="impulse-row" style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--card-inset)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>PULSE (nA)</label>
          <input type="range" name="impulse" min="-100" max="100" step="1" value={params.impulse} onChange={handleParamChange} style={{ width: '100%', accentColor: 'var(--accent)' }} />
          <span style={{ fontSize: '0.8rem', textAlign: 'right', marginTop: '0.25rem' }}>{params.impulse} nA</span>
        </div>
      </div>

      <div className="section-header-row">
        <h3 className="section-title">Parameters</h3>
        <select className="preset-dropdown" onChange={handlePresetChange} defaultValue="">
          <option value="" disabled>Presets...</option>
          {selectedModel === 'lif' && (<option value="lif-tonic">Tonic Spiking</option>)}
          {selectedModel === 'alif' && (<><option value="alif-sfa">Spike-Freq. Adaptation</option><option value="alif-tonic">Tonic Spiking</option></>)}
          {selectedModel === 'eif' && (<><option value="eif-sub-pulse">Subthreshold Pulse</option><option value="eif-supra-pulse">Suprathreshold Pulse</option><option value="eif-sub-step">Sub-Rheobase Step</option><option value="eif-supra-step">Supra-Rheobase Step</option></>)}
          {selectedModel === 'qif' && (<><option value="qif-sub-pulse">Subthreshold Pulse</option><option value="qif-supra-pulse">Suprathreshold Pulse</option><option value="qif-sub-step">Sub-Rheobase Step</option><option value="qif-supra-step">Supra-Rheobase Step</option></>)}
          {selectedModel === 'izhikevich' && (
            <optgroup label="The 20 Izhikevich Behaviors">
              <option value="izh-tonicSpiking">1. Tonic Spiking</option>
              <option value="izh-phasicSpiking">2. Phasic Spiking</option>
              <option value="izh-tonicBursting">3. Tonic Bursting</option>
              <option value="izh-phasicBursting">4. Phasic Bursting</option>
              <option value="izh-mixedMode">5. Mixed Mode</option>
              <option value="izh-sfa">6. Spike Freq. Adaptation</option>
              <option value="izh-class1">7. Class 1 Excitable</option>
              <option value="izh-class2">8. Class 2 Excitable</option>
              <option value="izh-spikeLatency">9. Spike Latency</option>
              <option value="izh-subOscillations">10. Subthreshold Oscillations</option>
              <option value="izh-resonator">11. Resonator</option>
              <option value="izh-integrator">12. Integrator</option>
              <option value="izh-reboundSpike">13. Rebound Spike</option>
              <option value="izh-reboundBurst">14. Rebound Burst</option>
              <option value="izh-threshVariability">15. Threshold Variability</option>
              <option value="izh-bistability">16. Bistability</option>
              <option value="izh-dap">17. Depolarizing After-Potential</option>
              <option value="izh-accommodation">18. Accommodation</option>
              <option value="izh-inhibitionSpiking">19. Inhibition-Induced Spiking</option>
              <option value="izh-inhibitionBursting">20. Inhibition-Induced Bursting</option>
              <option value="izh-chaos">21. Chaos</option>
            </optgroup>
          )}
        </select>
      </div>

      <div className="params-grid">
        {selectedModel !== 'izhikevich' && (
          <>
            <div className="param-item"><label>Resting Pot. (V_rest)</label><input type="range" name="vRest" min="-90" max="-60" step="1" value={params.vRest} onChange={handleParamChange} /><span>{params.vRest} mV</span></div>
            <div className="param-item"><label>Limit Cutoff (V_th)</label><input type="range" name="vTh" min="-65" max="0" step="1" value={params.vTh} onChange={handleParamChange} /><span>{params.vTh} mV</span></div>
            <div className="param-item"><label>Reset Pot. (V_reset)</label><input type="range" name="vReset" min="-90" max="-60" step="1" value={params.vReset} onChange={handleParamChange} /><span>{params.vReset} mV</span></div>
            <div className="param-item"><label>Resistance (R)</label><input type="range" name="R" min="1" max="20" step="1" value={params.R} onChange={handleParamChange} /><span>{params.R} MΩ</span></div>
            <div className="param-item"><label>Capacitance (C)</label><input type="range" name="C" min="0.5" max="5" step="0.5" value={params.C} onChange={handleParamChange} /><span>{params.C} nF</span></div>
            <div className="param-item"><label>Refractory (t_ref)</label><input type="range" name="tRef" min="0" max="10" step="0.5" value={params.tRef} onChange={handleParamChange} /><span>{params.tRef} ms</span></div>
          </>
        )}
        
        {selectedModel === 'alif' && (
          <>
            <div className="param-item"><label>Subthresh. (a)</label><input type="range" name="a" min="-1" max="2" step="0.1" value={params.a} onChange={handleParamChange} /><span>{params.a} nS</span></div>
            <div className="param-item"><label>Adapt. Time (tau_w)</label><input type="range" name="tauW" min="10" max="300" step="10" value={params.tauW} onChange={handleParamChange} /><span>{params.tauW} ms</span></div>
            <div className="param-item"><label>Spike Adapt. (b)</label><input type="range" name="b" min="0" max="3" step="0.1" value={params.b} onChange={handleParamChange} /><span>{params.b} nA</span></div>
          </>
        )}

        {selectedModel === 'eif' && (
          <>
            <div className="param-item"><label>Rheobase (&theta;_rh)</label><input type="range" name="thetaRh" min="-65" max="-40" step="1" value={params.thetaRh} onChange={handleParamChange} /><span>{params.thetaRh} mV</span></div>
            <div className="param-item"><label>Slope Factor (&Delta;_T)</label><input type="range" name="deltaT" min="0.5" max="5" step="0.5" value={params.deltaT} onChange={handleParamChange} /><span>{params.deltaT} mV</span></div>
          </>
        )}

        {selectedModel === 'qif' && (
          <>
            <div className="param-item"><label>Crit. Thresh. (u_c)</label><input type="range" name="uC" min="-65" max="-40" step="1" value={params.uC} onChange={handleParamChange} /><span>{params.uC} mV</span></div>
            <div className="param-item"><label>Steepness (a_0)</label><input type="range" name="a0" min="0.01" max="0.3" step="0.01" value={params.a0} onChange={handleParamChange} /><span>{params.a0}</span></div>
          </>
        )}

        {/* The Exact Table Parameters for Izhikevich */}
        {selectedModel === 'izhikevich' && (
          <>
            <div className="param-item"><label>Init Pot. (V_m)</label><input type="range" name="vInit" min="-90" max="-40" step="1" value={params.vInit} onChange={handleParamChange} /><span>{params.vInit} mV</span></div>
            <div className="param-item"><label>Init Recov. (U_m)</label><input type="range" name="uInit" min="-30" max="80" step="1" value={params.uInit} onChange={handleParamChange} /><span>{params.uInit} mV</span></div>
            <div className="param-item"><label>Threshold (V_th)</label><input type="range" name="vThIzh" min="0" max="50" step="1" value={params.vThIzh} onChange={handleParamChange} /><span>{params.vThIzh} mV</span></div>
            <div className="param-item"><label>Abs. Lower (V_min)</label><input type="range" name="vMin" min="-100" max="-50" step="1" value={params.vMin} onChange={handleParamChange} /><span>{params.vMin} mV</span></div>
            
            <div className="param-item"><label>Recov. Scale (a)</label><input type="range" name="izhA" min="-0.1" max="1.5" step="0.01" value={params.izhA} onChange={handleParamChange} /><span>{params.izhA}</span></div>
            <div className="param-item"><label>Sensitivity (b)</label><input type="range" name="izhB" min="-1.5" max="3" step="0.01" value={params.izhB} onChange={handleParamChange} /><span>{params.izhB}</span></div>
            <div className="param-item"><label>Reset Pot. (c)</label><input type="range" name="izhC" min="-75" max="-40" step="1" value={params.izhC} onChange={handleParamChange} /><span>{params.izhC} mV</span></div>
            <div className="param-item"><label>Reset Step (d)</label><input type="range" name="izhD" min="-25" max="15" step="0.5" value={params.izhD} onChange={handleParamChange} /><span>{params.izhD}</span></div>
            
            <div className="param-item" style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
              <input type="checkbox" name="consistent_integration" id="consistent_integration" checked={params.consistent_integration} onChange={handleParamChange} style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }} />
              <label htmlFor="consistent_integration" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', cursor: 'pointer' }}>Consistent Integration (0.5ms Steps)</label>
            </div>

            {/* The Magic Checkbox to solve Euler Overshoot Noise */}
            <div className="param-item" style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
              <input type="checkbox" name="high_precision" id="high_precision" checked={params.high_precision} onChange={handleParamChange} style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }} />
              <label htmlFor="high_precision" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', cursor: 'pointer' }}>High Precision (0.1ms Micro-steps)</label>
            </div>
          </>
        )}
      </div>
    </div>
  );
}