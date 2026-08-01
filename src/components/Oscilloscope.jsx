import { useRef, useEffect } from 'react';

export default function Oscilloscope({ dataRef, currentVm, vTh, isPaused, setIsPaused, stablePoint, unstablePoint, selectedModel, params }) {
  const canvasRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const mouseRef = useRef(null);

  const dynamicValsRef = useRef({ vTh, stablePoint, unstablePoint, selectedModel, params });

  useEffect(() => {
    dynamicValsRef.current = { vTh, stablePoint, unstablePoint, selectedModel, params };
  }, [vTh, stablePoint, unstablePoint, selectedModel, params]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    const dpr = window.devicePixelRatio || 1;
    
    const logicalWidth = 2000; 
    const logicalHeight = 400;

    canvas.width = logicalWidth * dpr;
    canvas.height = logicalHeight * dpr;
    ctx.scale(dpr, dpr);

    const draw = () => {
      const data = dataRef.current;
      const { vTh, stablePoint, unstablePoint, selectedModel, params } = dynamicValsRef.current;
      
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      // Izhikevich uses a strict +30mV Peak reset line.
      const displayThresh = selectedModel === 'izhikevich' ? params.vThIzh : vTh;
      
      // 1. Draw numerical cutoff line
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      const threshY = logicalHeight - ((displayThresh + 90) / 130) * logicalHeight;
      ctx.moveTo(0, threshY);
      ctx.lineTo(logicalWidth, threshY);
      ctx.stroke();

      // 2. Draw Unstable Point (Now includes Izhikevich)
      if (unstablePoint !== null && (selectedModel === 'eif' || selectedModel === 'qif' || selectedModel === 'izhikevich')) {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.8)'; 
        ctx.beginPath();
        const uY = logicalHeight - ((unstablePoint + 90) / 130) * logicalHeight;
        ctx.moveTo(0, uY);
        ctx.lineTo(logicalWidth, uY);
        ctx.stroke();
      }

      // 3. Draw Stable Point (Now includes Izhikevich)
      if (stablePoint !== null && (selectedModel === 'eif' || selectedModel === 'qif' || selectedModel === 'izhikevich')) {
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.8)'; 
        ctx.beginPath();
        const sY = logicalHeight - ((stablePoint + 90) / 130) * logicalHeight;
        ctx.moveTo(0, sY);
        ctx.lineTo(logicalWidth, sY);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // 4. Draw Voltage Signal
      ctx.strokeStyle = '#14b8a6'; 
      ctx.lineWidth = 2.5;         
      ctx.lineJoin = 'round';      
      ctx.beginPath();
      
      data.forEach((val, index) => {
        const x = (index / data.length) * logicalWidth;
        const y = logicalHeight - ((val + 90) / 130) * logicalHeight;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // 5. ISI Measurement on Hover
      if (mouseRef.current) {
        const { x, cssWidth } = mouseRef.current;
        const hoverIndex = Math.floor((x / cssWidth) * data.length);

        const spikeIndices = [];
        // Map exact spike target based on model peak
        const targetSpikeVal = selectedModel === 'izhikevich' ? params.vThIzh : 20;
        data.forEach((val, idx) => {
          if (val === targetSpikeVal) spikeIndices.push(idx);
        });

        let leftSpike = -1;
        let rightSpike = -1;

        for (let i = 0; i < spikeIndices.length; i++) {
          if (spikeIndices[i] <= hoverIndex) {
            leftSpike = spikeIndices[i];
          } else if (spikeIndices[i] > hoverIndex && rightSpike === -1) {
            rightSpike = spikeIndices[i];
            break;
          }
        }

        if (leftSpike !== -1 && rightSpike !== -1) {
          const xLeft = (leftSpike / data.length) * logicalWidth;
          const xRight = (rightSpike / data.length) * logicalWidth;
          const yLevel = 60; 

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(xLeft, yLevel);
          ctx.lineTo(xRight, yLevel);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.moveTo(xLeft, yLevel - 10);
          ctx.lineTo(xLeft, yLevel + 10);
          ctx.moveTo(xRight, yLevel - 10);
          ctx.lineTo(xRight, yLevel + 10);
          ctx.stroke();

          const timeDiff = rightSpike - leftSpike;
          const text = `${timeDiff} ms`;
          
          ctx.font = '600 14px Inter, system-ui, sans-serif';
          ctx.textAlign = 'center';
          const textWidth = ctx.measureText(text).width;
          const centerX = xLeft + (xRight - xLeft) / 2;
          
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.beginPath();
          ctx.roundRect(centerX - textWidth / 2 - 8, yLevel - 28, textWidth + 16, 24, 6);
          ctx.fill();
          
          ctx.fillStyle = '#fff';
          ctx.fillText(text, centerX, yLevel - 11);
        }
      }

      if (!isPaused && scrollContainerRef.current) {
        scrollContainerRef.current.scrollLeft = scrollContainerRef.current.scrollWidth;
      }

      animationId = requestAnimationFrame(draw);
    };
    
    draw();
    return () => cancelAnimationFrame(animationId);
  }, [dataRef, isPaused]); 

  const handleMouseMove = (e) => { mouseRef.current = { x: e.nativeEvent.offsetX, cssWidth: e.target.clientWidth }; };
  const handleMouseLeave = () => { mouseRef.current = null; };

  // Calculate the correct readout text for the red HUD line
  let limitReadoutText = <i>Limit (V<sub>th</sub>)</i>;
  if (selectedModel === 'eif' || selectedModel === 'qif') limitReadoutText = <i>Cutoff</i>;
  if (selectedModel === 'izhikevich') limitReadoutText = <i>Peak Reset</i>;

  return (
    <div className="card" style={{ position: 'relative' }}>
      
      <div className="oscilloscope-header">
        <h2>Membrane Potential</h2>
        <button className={`pause-btn ${isPaused ? 'paused' : ''}`} onClick={() => setIsPaused(!isPaused)}>
          {isPaused ? '▶ Resume' : '⏸ Pause'}
        </button>
      </div>
      
      <div className="hud-overlay" style={{ top: '4.5rem', right: '2.5rem' }}>
        <div className="hud-item text-teal">
          <span><i>V<sub>m</sub></i> (<i>v</i>):</span> <strong>{currentVm.toFixed(1)} mV</strong>
        </div>
        
        <div className="hud-item text-red">
          <span>{limitReadoutText}:</span> <strong>{selectedModel === 'izhikevich' ? params.vThIzh.toFixed(1) : vTh.toFixed(1)} mV</strong>
        </div>
        
        {/* FIX: Now includes izhikevich in the render condition */}
        {unstablePoint !== null && (selectedModel === 'eif' || selectedModel === 'qif' || selectedModel === 'izhikevich') && (
          <>
            <div className="hud-item" style={{ color: '#3b82f6' }}>
              <span>Stable (<i>u<sub>eq</sub></i>):</span> <strong>{stablePoint.toFixed(1)} mV</strong>
            </div>
            <div className="hud-item text-amber">
              <span>Unstable (<i>ϑ</i>):</span> <strong>{unstablePoint.toFixed(1)} mV</strong>
            </div>
          </>
        )}
      </div>

      <div className="canvas-container" ref={scrollContainerRef}>
        <canvas ref={canvasRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ width: '2000px', height: '100%', display: 'block', cursor: 'crosshair' }} />
      </div>
    </div>
  );
}