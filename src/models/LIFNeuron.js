export class LIFNeuron {
  constructor() {
    this.V = -70;         // Start at resting potential
    this.dt = 1;          // Time step integration (ms)
    this.refractoryTimer = 0; 
  }

  update(currentI, params) {
    // Calculate time constant dynamically
    const tau_m = params.R * params.C; 
    let spiked = false;

    // If the neuron just fired, it ignores input during the refractory period
    if (this.refractoryTimer > 0) {
      this.refractoryTimer -= this.dt;
      this.V = params.vReset;
    } else {
      // 1. Calculate the change in voltage based on the LIF equation
      let dV = (-(this.V - params.vRest) + params.R * currentI) / tau_m;
      
      // 2. Apply the change
      this.V += dV * this.dt;
      
      // 3. Check for action potential (spike)
      if (this.V >= params.vTh) {
        this.V = params.vReset;
        spiked = true;
        this.refractoryTimer = params.tRef; // Start the refractory cooldown
      }
    }
    
    return { v: this.V, spiked };
  }
}