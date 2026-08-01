export default function ModelExplanation({ selectedModel }) {
  
  if (selectedModel === 'alif') {
    return (
      <div className="card explanation-card">
        <h2>Adaptive Leaky Integrate-and-Fire (ALIF) Model</h2>
        
        <div className="explanation-grid">
          <div className="explanation-section">
            <h3>Overview & Mechanism</h3>
            <p>
              The Adaptive Leaky Integrate-and-Fire (ALIF) neuron extends the classic LIF model by introducing internal adaptation variables that dynamically modulate the neuron's behavior over time.
            </p>
            <p>
              The primary purpose of this model is to capture <strong>Spike-Frequency Adaptation (SFA)</strong>. When a biological neuron receives a strong, sustained stimulus, it fires very rapidly at first. However, as time passes, the neuron's ion channels adapt, causing the firing rate to slow down—even though the input current remains constant.
            </p>
          </div>

          <div className="explanation-section">
            <h3>Generalized Mathematical Formulation</h3>
            <p>
              The ALIF model couples the membrane potential (<span className="math-italic">u</span>) with one or more adaptation currents (<span className="math-italic">w<sub>k</sub></span>). The governing differential equations are:
            </p>
            
            <div className="equation-box">
              {/* Equation 1 */}
              <div className="math-eq">
                <span className="math-italic">&tau;<sub>m</sub></span>
                <div className="math-frac">
                  <span className="math-num">d<span className="math-italic">u</span></span>
                  <span className="math-den">d<span className="math-italic">t</span></span>
                </div>
                <span>= <span className="math-italic">F</span>(<span className="math-italic">u</span>) - <span className="math-italic">R</span> &sum;<sub><span className="math-italic">k</span></sub> <span className="math-italic">w<sub>k</sub></span> + <span className="math-italic">R I</span>(<span className="math-italic">t</span>),</span>
              </div>

              {/* Equation 2 */}
              <div className="math-eq">
                <span className="math-italic">&tau;<sub>k</sub></span>
                <div className="math-frac">
                  <span className="math-num">d<span className="math-italic">w<sub>k</sub></span></span>
                  <span className="math-den">d<span className="math-italic">t</span></span>
                </div>
                <span>= <span className="math-italic">a<sub>k</sub></span>(<span className="math-italic">u</span> - <span className="math-italic">u</span><sub>rest</sub>) - <span className="math-italic">w<sub>k</sub></span> + <span className="math-italic">b<sub>k</sub></span><span className="math-italic">&tau;<sub>k</sub></span> &sum;<sub><span className="math-italic">t<sup>f</sup></span></sub> &delta;(<span className="math-italic">t</span> - <span className="math-italic">t<sup>f</sup></span>),</span>
              </div>

              {/* Spike Condition */}
              <div className="math-eq" style={{ justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
                <span>If firing:</span>
                <span><span className="math-italic">u</span> = <span className="math-italic">u</span><sub>reset</sub> .</span>
              </div>
            </div>

            <p>
              Here, <span className="math-italic">F(u)</span> defines the baseline neuron dynamics. For a standard Leaky formulation, <span className="math-italic">F(u) = -(u - u<sub>rest</sub>)</span>. 
              The adaptation current decays based on its time constant (&tau;<sub>k</sub>), scales with subthreshold voltage (<span className="math-italic">a<sub>k</sub></span>), and experiences a discrete jump driven by the Dirac delta function (&delta;) at the moment of each spike (<span className="math-italic">t<sup>f</sup></span>).
            </p>
          </div>
        </div>
      </div>
    );
  }

// Add this right before the ALIF block in ModelExplanation.jsx

  if (selectedModel === 'eif') {
    return (
      <div className="card explanation-card">
        <h2>Exponential Integrate-and-Fire (EIF) Model</h2>
        
        <div className="explanation-grid">
        <div className="explanation-section">
            <h3>Phase-Plane Dynamics & Bifurcation</h3>
            <p>
              Unlike a hard threshold where a spike is declared instantly, the EIF model features a soft threshold (&theta;<sub>rh</sub>) resulting in complex phase-plane dynamics. Assuming low injected current, the rate of change equation <span className="math-italic">f(u) = 0</span> features two distinct zero-crossings:
            </p>
            <ul>
              <li><strong>The Stable Point (<span className="math-italic">u<sub>rest</sub></span>):</strong> Where the voltage naturally settles.</li>
              <li><strong>The Unstable Point (<span className="math-italic">&vartheta;</span>):</strong> A true point of no return. If <span className="math-italic">u &lt; &vartheta;</span>, the voltage decays back to rest. If <span className="math-italic">u &gt; &vartheta;</span>, the exponential term dominates and the voltage accelerates toward infinity.</li>
            </ul>
            <p>
              <strong>Saddle-Node Bifurcation:</strong> If the injected continuous current (<span className="math-italic">I<sub>0</sub></span>) is sufficiently large, it lifts the entire curve above zero. Both fixed points are destroyed. Without an unstable point holding it back, the neuron enters a regime of repetitive, autonomous firing.
            </p>
            <p>
              In computational simulations, because the voltage goes to infinity, an absolute numerical cutoff limit (<span className="math-italic">&theta;<sub>reset</sub></span>) is utilized to manually intercept the runaway voltage and trigger the reset.
            </p>
          </div>

          <div className="explanation-section">
            <h3>Mathematical Formulation</h3>
            <p>
              The defining characteristic of the model is the exponential term added to the standard passive leak equation:
            </p>
            
            <div className="equation-box">
              <div className="math-eq">
                <span className="math-italic">&tau;</span>
                <div className="math-frac">
                  <span className="math-num">d<span className="math-italic">u</span></span>
                  <span className="math-den">d<span className="math-italic">t</span></span>
                </div>
                <span>= -(<span className="math-italic">u</span> - <span className="math-italic">u</span><sub>rest</sub>) + &Delta;<sub><span className="math-italic">T</span></sub> exp(</span>
                <div className="math-frac">
                  <span className="math-num"><span className="math-italic">u</span> - &theta;<sub><span className="math-italic">rh</span></sub></span>
                  <span className="math-den">&Delta;<sub><span className="math-italic">T</span></sub></span>
                </div>
                <span>) + <span className="math-italic">R &middot; I</span>(<span className="math-italic">t</span>);</span>
              </div>
              <div className="math-eq" style={{ justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
                <span>If firing:</span>
                <span>(<span className="math-italic">u</span> = <span className="math-italic">u</span><sub>reset</sub>)</span>
              </div>
            </div>

            <p>
              Here, <span className="math-italic">&theta;<sub>rh</sub></span> is the rheobase threshold where the exponential growth begins, and <span className="math-italic">&Delta;<sub>T</sub></span> is the slope factor detailing the sharpness of the spike initiation. In computational simulations, an absolute numerical cutoff limit (such as <span className="math-italic">V<sub>th</sub></span>) is utilized to manually intercept the runaway voltage and trigger the reset condition.
            </p>
          </div>
        </div>
      </div>
    );
  }
if (selectedModel === 'qif') {
    return (
      <div className="card explanation-card">
        <h2>Quadratic Integrate-and-Fire (QIF) Model</h2>
        
        <div className="explanation-grid">
          <div className="explanation-section">
            <h3>Overview & Mechanism</h3>
            <p>
              The Quadratic Integrate-and-Fire (QIF) model is a significant upgrade from the standard linear LIF model. Instead of relying on a strict linear leak, the QIF model utilizes a parabolic (quadratic) function to govern the membrane potential.
            </p>
            <p>
              This quadratic nature elegantly defines three distinct voltage zones: The <strong>Recovery Zone</strong> (<span className="math-italic">u &lt; u<sub>rest</sub></span>) where voltage drifts up, the <strong>Leak Zone</strong> (<span className="math-italic">u<sub>rest</sub> &lt; u &lt; u<sub>c</sub></span>) where voltage decays down to rest, and the <strong>Spike Zone</strong> (<span className="math-italic">u &gt; u<sub>c</sub></span>) where voltage explodes towards infinity.
            </p>
          </div>

          <div className="explanation-section">
            <h3>Mathematical Formulation</h3>
            <p>
              The subthreshold membrane potential (<span className="math-italic">u</span>) is governed by the following non-linear differential equation:
            </p>
            
            <div className="equation-box">
              <div className="math-eq">
                <span className="math-italic">&tau;</span>
                <div className="math-frac">
                  <span className="math-num">d<span className="math-italic">u</span></span>
                  <span className="math-den">d<span className="math-italic">t</span></span>
                </div>
                <span>= <span className="math-italic">a<sub>0</sub></span>(<span className="math-italic">u</span> - <span className="math-italic">u</span><sub>rest</sub>)(<span className="math-italic">u</span> - <span className="math-italic">u<sub>c</sub></span>) + <span className="math-italic">R &middot; I</span>(<span className="math-italic">t</span>);</span>
              </div>
              <div className="math-eq" style={{ justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
                <span>If firing:</span>
                <span>(<span className="math-italic">u</span> &rarr; <span className="math-italic">u</span><sub>reset</sub>)</span>
              </div>
            </div>

            <p>
              Here, <span className="math-italic">a<sub>0</sub></span> is a scaling parameter defining the steepness of the parabola, <span className="math-italic">u<sub>rest</sub></span> is the stable resting potential, and <span className="math-italic">u<sub>c</sub></span> is the unstable critical threshold. As current increases, the stable and unstable points converge via a Saddle-Node Bifurcation precisely at the mathematical midpoint: <span className="math-italic">u = (u<sub>rest</sub> + u<sub>c</sub>) / 2</span>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (selectedModel === 'izhikevich') {
    return (
      <div className="card explanation-card">
        <h2>Izhikevich Model</h2>
        
        <div className="explanation-grid">
          <div className="explanation-section">
            <h3>Overview & Mechanism</h3>
            <p>
              Introduced by Eugene M. Izhikevich in 2003, this mathematical framework elegantly bridges the gap between biological accuracy and computational efficiency. By applying bifurcation methodologies to the highly complex 4-dimensional Hodgkin-Huxley equations, Izhikevich reduced the neurodynamics into an elegant two-dimensional system.
            </p>
            <p>
              The true power of this model is that it does not alter its fundamental equations for different neuron types; by tweaking just four dimensionless parameters (<span className="math-italic">a, b, c, d</span>), it can seamlessly reproduce the exact topological behavior of almost any biological cell in the mammalian cortex.
            </p>
          </div>

          <div className="explanation-section">
            <h3>Mathematical Formulation</h3>
            <p>
              The model is defined by a system of two coupled non-linear Ordinary Differential Equations (ODEs), paired with an artificial discrete reset condition. 
            </p>
            <div className="equation-box">
              <div className="math-eq">
                <span className="math-italic">v'</span>
                <span>= 0.04<span className="math-italic">v</span><sup>2</sup> + 5<span className="math-italic">v</span> + 140 - <span className="math-italic">u</span> + <span className="math-italic">I</span></span>
              </div>
              <div className="math-eq">
                <span className="math-italic">u'</span>
                <span>= <span className="math-italic">a</span>(<span className="math-italic">b v</span> - <span className="math-italic">u</span>)</span>
              </div>
              <div className="math-eq" style={{ justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
                <span>If <span className="math-italic">v</span> &ge; 30 mV, then:</span>
                <span><span className="math-italic">v</span> &larr; <span className="math-italic">c</span> ,  <span className="math-italic">u</span> &larr; <span className="math-italic">u</span> + <span className="math-italic">d</span></span>
              </div>
            </div>
            <p>
              The quadratic polynomial was obtained by fitting the spike initiation dynamics of a cortical neuron. <span className="math-italic">u</span> acts as the recovery variable, accounting for the activation of K<sup>+</sup> and inactivation of Na<sup>+</sup> ionic currents.
            </p>
          </div>

<div className="explanation-section">
            <h3>The 20 Biological Topologies</h3>
            <p style={{ marginBottom: '1rem' }}>
              By manipulating the (<span className="math-italic">a, b, c, d</span>) parameters, this model mathematically reproduces the known catalog of 20+ distinct mammalian cortical cell firing patterns.
            </p>
            <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-muted)' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'var(--text-main)' }}>Tonic & Phasic Spiking:</strong> Simulates excitatory neurons that fire continuously, or fire exactly once and ignore further continuous input.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'var(--text-main)' }}>Bursting (Tonic & Phasic):</strong> Distinct, rapid clusters of spikes separated by periods of silence (common in layer 5 cortex).</li>
              <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'var(--text-main)' }}>Rebound Spiking/Bursting:</strong> Paradoxical firing that occurs strictly when a strong <em>inhibitory</em> (negative) current is released. To test this: Load the preset, then grab the Injected Current slider and manually drag it to <code>0 nA</code>.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'var(--text-main)' }}>Inhibition-Induced Firing:</strong> Highly unique behavior where a continuous, massive negative current (e.g., -80nA) paradoxically <em>causes</em> the neuron to fire.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'var(--text-main)' }}>Bistability:</strong> The neuron has two stable resting states. It remains quiet until hit with a brief positive pulse, causing it to fire continuously. A brief negative pulse will stop it again.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'var(--text-main)' }}>Chaos:</strong> Extreme parameter tuning (b=2, d=-16) resulting in wildly unpredictable, non-repeating firing behavior.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }
  // Fallback to LIF Explanation
  return (
    <div className="card explanation-card">
      <h2>Leaky Integrate-and-Fire (LIF) Model</h2>
      
      <div className="explanation-grid">
        <div className="explanation-section">
          <h3>Overview & Mechanism</h3>
          <p>
            The Leaky Integrate-and-Fire (LIF) model is one of the foundational pillars of computational neuroscience. 
            It strips away exhaustive biological details, reducing the neuron to an elegant, mathematically tractable 
            electrical Resistor-Capacitor (RC) circuit. The cell membrane acts as a Capacitor (<span className="math-italic">C</span>) that stores charge, 
            while the ion channels act as a Resistor (<span className="math-italic">R</span>) that leaks charge over time.
          </p>
          <p>
            The neuron operates in four distinct phases: <strong>Integrate</strong> (accumulating incoming current), 
            <strong> Leak</strong> (passively losing voltage towards resting potential), <strong>Fire</strong> (emitting a discrete spike when crossing the threshold), 
            and <strong>Reset</strong> (instantly returning to a baseline voltage).
          </p>
        </div>

<div className="explanation-section">
            <h3>Mathematical Formulation</h3>
            <p>
              In advanced biophysical literature, the equation is often formulated using membrane conductance (<span className="math-italic">g<sub>L</sub></span>) and capacitance (<span className="math-italic">C</span>) directly:
            </p>
            
            <div className="equation-box">
              <div className="math-eq">
                <span className="math-italic">C</span>
                <div className="math-frac">
                  <span className="math-num">d<span className="math-italic">V</span></span>
                  <span className="math-den">d<span className="math-italic">t</span></span>
                </div>
                <span>= -<span className="math-italic">g<sub>L</sub></span>(<span className="math-italic">V</span> - <span className="math-italic">E<sub>L</sub></span>) + <span className="math-italic">g<sub>L</sub></span>&Delta;<sub><span className="math-italic">T</span></sub> exp(</span>
                <div className="math-frac">
                  <span className="math-num"><span className="math-italic">V</span> - <span className="math-italic">V<sub>T</sub></span></span>
                  <span className="math-den">&Delta;<sub><span className="math-italic">T</span></sub></span>
                </div>
                <span>) + <span className="math-italic">I</span>;</span>
              </div>
              <div className="math-eq" style={{ justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
                <span>If firing:</span>
                <span>(<span className="math-italic">V</span> = <span className="math-italic">V</span><sub>reset</sub>)</span>
              </div>
            </div>

            <p>
              Here, <span className="math-italic">V<sub>T</sub></span> (labeled as &theta;<sub>rh</sub> in the controls) is the fixed soft-threshold parameter where the exponential term begins to dominate the linear leak, and <span className="math-italic">&Delta;<sub>T</sub></span> is the slope factor detailing the sharpness of the spike initiation.
            </p>
          </div>
      </div>
    </div>
  );
}