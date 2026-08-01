export class IFNeuron {
  constructor() {
    this.V = -70;         // Start at resting potential
    this.dt = 1;          // Time step integration (ms)
    this.refractoryTimer = 0; 
  }

  update(currentI, params) {
    let spiked = false;

    // If the neuron just fired, it ignores input during the refractory period
    if (this.refractoryTimer > 0) {
      this.refractoryTimer -= this.dt;
      this.V = params.vReset;
    } else {
      // 1. Calculate the change in voltage. 
      // Notice there is no leak: -(V - V_rest) / R has been removed.
      // It is purely the current divided by capacitance.
      let dV = currentI / params.C;
      
      // 2. Apply the change
      this.V += dV * this.dt;
      
      // 3. Check for action potential (spike)
      if (this.V >= params.vTh) {
        this.V = params.vReset;
        spiked = true;
        this.refractoryTimer = params.tRef;
      }
    }
    
    return { v: this.V, spiked };
  }
}