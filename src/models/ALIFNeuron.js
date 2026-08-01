export class ALIFNeuron {
  constructor() {
    this.V = -70;         // Membrane potential (u)
    this.w = 0;           // Adaptation current (w_k, where k=1)
    this.dt = 1;          // Time step integration (ms)
    this.refractoryTimer = 0; 
  }

  update(currentI, params) {
    const tau_m = params.R * params.C; 
    let spiked = false;

    // 1. Calculate Subthreshold Adaptation (w_k)
    // Maps exactly to: tau_k * (dw_k/dt) = a_k*(u - u_rest) - w_k
    let dw = (params.a * (this.V - params.vRest) - this.w) / params.tauW;
    this.w += dw * this.dt;

    if (this.refractoryTimer > 0) {
      this.refractoryTimer -= this.dt;
      this.V = params.vReset;
    } else {
      
      // 2. Define F(u)
      // For the standard ALIF model, F(u) is the linear passive leak.
      const F_u = -(this.V - params.vRest);

      // 3. Membrane Potential Equation
      // Maps exactly to: tau_m * (du/dt) = F(u) - R * sum(w_k) + R * I(t)
      let dV = (F_u - (params.R * this.w) + (params.R * currentI)) / tau_m;
      this.V += dV * this.dt;
      
      // 4. Spike Condition
      if (this.V >= params.vTh) {
        // If firing: u = u_reset
        this.V = params.vReset; 
        spiked = true;
        this.refractoryTimer = params.tRef;
        
        // Spike-Triggered Adaptation
        // Integrating the Dirac delta function delta(t - t^f) results in a discrete jump of b
        this.w += params.b; 
      }
    }
    
    return { v: this.V, spiked };
  }
}