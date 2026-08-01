export class QIFNeuron {
  constructor() {
    this.V = -70;         
    this.dt = 1;          
    this.refractoryTimer = 0; 
  }

  update(currentI, params) {
    let spiked = false;
    const tau = params.R * params.C;

    if (this.refractoryTimer > 0) {
      this.refractoryTimer -= this.dt;
      this.V = params.vReset;
    } else {
      
      // Calculate the QIF differential equation: 
      // tau * (du/dt) = a0 * (u - u_rest) * (u - u_c) + R * I
      const parabola = params.a0 * (this.V - params.vRest) * (this.V - params.uC);
      const input = params.R * currentI;
      
      const dV = (parabola + input) / tau;
      
      this.V += dV * this.dt;
      
      // Spike Condition (Cutoff)
      if (this.V >= params.vTh) {
        this.V = params.vReset; 
        spiked = true;
        this.refractoryTimer = params.tRef;
      }
    }
    
    return { v: this.V, spiked };
  }
}