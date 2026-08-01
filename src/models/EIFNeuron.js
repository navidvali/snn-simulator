export class EIFNeuron {
  constructor() {
    this.V = -70;         
    this.dt = 1;          
    this.refractoryTimer = 0; 
  }

  update(currentI, params) {
    let spiked = false;

    if (this.refractoryTimer > 0) {
      this.refractoryTimer -= this.dt;
      this.V = params.vReset;
    } else {
      
      // Calculate true Conductance (gL = 1/R)
      const gL = 1 / params.R;
      
      // 1. Calculate the linear leak term: -gL(V - E_L)
      const leak = -gL * (this.V - params.vRest);
      
      // 2. Calculate the exponential sodium term: gL * Delta_T * exp(...)
      const expTerm = gL * params.deltaT * Math.exp((this.V - params.thetaRh) / params.deltaT);

      // 3. Complete the differential equation: C * (dV/dt) = leak + expTerm + I
      // We divide by Capacitance (C) to solve for dV
      let dV = (leak + expTerm + currentI) / params.C;
      
      this.V += dV * this.dt;
      
      // 4. Spike Condition
      if (this.V >= params.vTh) {
        this.V = params.vReset; 
        spiked = true;
        this.refractoryTimer = params.tRef;
      }
    }
    
    return { v: this.V, spiked };
  }
}