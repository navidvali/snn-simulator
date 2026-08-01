export class IzhikevichNeuron {
  constructor(params) {
    // Initializes with the exact V_m and U_m from the textbook presets
    this.V = params ? params.vInit : -70;
    this.u = params ? params.uInit : -14;
  }

  update(currentI, params) {
    let spiked = false;

    // If High Precision is off, this runs exactly 1 loop (dt=1.0) just like the textbook.
    // If High Precision is on, it runs 10 micro-loops (dt=0.1) for perfect continuous math.
    const steps = params.high_precision ? 10 : 1;
    const dt = params.high_precision ? 0.1 : 1.0;

    for (let i = 0; i < steps; i++) {
      
      // 1. EXACT TEXTBOOK RESET: Checked at the start of the integration loop
      if (this.V >= params.vThIzh) {
        this.V = params.izhC;
        this.u += params.izhD;
        spiked = true;
      }

      // 2. TEXTBOOK INTEGRATION
      if (params.consistent_integration && !params.high_precision) {
        // Exact 2003 C-code: Two 0.5ms half-steps for V, one 1.0ms full-step for u
        this.V += 0.5 * (0.04 * this.V * this.V + 5 * this.V + 140 - this.u + currentI);
        this.V += 0.5 * (0.04 * this.V * this.V + 5 * this.V + 140 - this.u + currentI);
        this.u += params.izhA * (params.izhB * this.V - this.u);
      } else {
        // Scaled Euler (Used if consistent_integration is off, or if running 0.1ms micro-steps)
        this.V += dt * (0.04 * this.V * this.V + 5 * this.V + 140 - this.u + currentI);
        this.u += dt * params.izhA * (params.izhB * this.V - this.u);
      }

      // 3. Absolute lower limit to prevent math explosion on massive inhibition
      if (this.V < params.vMin) {
        this.V = params.vMin;
      }
    }

    // UI VISUALIZATION LOGIC ONLY (Does not alter the math above)
    // If it spiked, we force the output to be exactly the threshold so the graph draws cleanly.
    let outputV = spiked ? params.vThIzh : this.V;
    
    // If the final integration step pushed it over the threshold, we flag the spike for the UI
    // to draw the vertical line, but leave this.V high so the top of the loop catches it NEXT frame.
    if (this.V >= params.vThIzh && !spiked) {
      outputV = params.vThIzh;
      spiked = true;
    }

    return { v: outputV, spiked };
  }
}