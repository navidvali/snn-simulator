# SNN Simulator

An interactive Spiking Neural Network (SNN) simulator built with React and Vite for modeling, running, and visualizing biologically inspired spiking neuron dynamics in real time.

## Overview

This project simulates spiking neuron models by numerically integrating membrane potential dynamics over discrete time steps, triggering spikes upon crossing threshold, and visualizing live voltage traces through an interactive oscilloscope interface. It is designed to make experimenting with neuron models, biophysical parameters, and input currents intuitive.

## Screenshots

<!-- Replace the paths below with the actual image files in your repository (e.g., assets/...) -->

| Oscilloscope & Spike Activity | Controls & Model Explanation |
| :---: | :---: |
| ![Spike Raster Plot](assets/screenshot-raster.png) | ![Membrane Potential](assets/screenshot-membrane.png) |

## Features

- **Neuron Models:** Supports Integrate-and-Fire (IF), Leaky Integrate-and-Fire (LIF), Adaptive Leaky Integrate-and-Fire (ALIF), Exponential Integrate-and-Fire (EIF), Quadratic Integrate-and-Fire (QIF), and Izhikevich models
- **Interactive Oscilloscope:** Real-time visualization of membrane potential traces and spiking behavior
- **Configurable Parameters:** Dynamically adjust input currents, time constants, thresholds, and model-specific parameters
- **Built-in Model Explanations:** Side-by-side mathematical formulations and descriptions for each neuron model

## Mathematical Models

### Exponential Integrate-and-Fire (EIF)

Extends the standard leaky integrate-and-fire neuron with an exponential upswing term that models the rapid activation of sodium channels during spike initiation.

**Time-constant form:**

$$\tau \frac{\mathrm{d}u}{\mathrm{d}t} = -(u - u_{\text{rest}}) + \Delta_T \exp\left(\frac{u - \theta_{rh}}{\Delta_T}\right) + R \cdot I(t)$$

$$\text{If firing: } u = u_{\text{reset}}$$

**Equivalent conductance-based form** (where $\tau = C / g_L$ and $R = 1 / g_L$):

$$C \frac{\mathrm{d}V}{\mathrm{d}t} = -g_L(V - E_L) + g_L \Delta_T \exp\left(\frac{V - V_T}{\Delta_T}\right) + I$$

$$\text{If firing: } V = V_{\text{reset}}$$

- $u, V$: Membrane potential ($u_{\text{rest}}, E_L$: resting/leak reversal potential)
- $\tau, C, R, g_L$: Membrane time constant, capacitance, resistance, and leak conductance
- $\theta_{rh}, V_T$: Rheobase / firing threshold potential
- $\Delta_T$: Slope factor controlling the sharpness of spike initiation
- $I(t)$: External input current

---

### Adaptive Integrate-and-Fire (ALIF / Generalized Adaptive IF)

Couples membrane voltage dynamics with one or more adaptation variables $w_k$ to capture biological behaviors such as spike-frequency adaptation and subthreshold resonance.

$$\tau_m \frac{\mathrm{d}u}{\mathrm{d}t} = F(u) - R \sum_k w_k + R I(t)$$

$$\tau_k \frac{\mathrm{d}w_k}{\mathrm{d}t} = a_k(u - u_{\text{rest}}) - w_k + b_k \tau_k \sum_{t^f} \delta(t - t^f)$$

$$\text{If firing: } u = u_{\text{reset}}$$

- $F(u)$: Intrinsic membrane voltage dynamics (e.g., $-(u - u_{\text{rest}})$ for linear leak)
- $w_k, \tau_k$: Adaptation currents and their decay time constants
- $a_k$: Subthreshold adaptation coupling strength
- $b_k$: Spike-triggered adaptation increment applied at each firing time $t^f$ via the Dirac delta $\delta(t - t^f)$

---

### Quadratic Integrate-and-Fire (QIF)

Replaces the linear leak with a quadratic nonlinearity, serving as the canonical model for Type I excitability where firing rate scales smoothly from zero near threshold.

$$\tau \frac{\mathrm{d}u}{\mathrm{d}t} = a_0 (u - u_{\text{rest}})(u - u_c) + R \cdot I(t)$$

$$\text{If firing: } u \to u_{\text{reset}}$$

- $a_0 > 0$: Scaling factor controlling the curvature of the voltage upswing
- $u_{\text{rest}}$: Resting membrane potential
- $u_c$: Critical voltage threshold above which the membrane potential rapidly diverges to generate a spike

---

### Izhikevich Model

A computationally efficient 2D dynamical system that reproduces a wide spectrum of cortical spiking patterns (regular spiking, bursting, chattering, fast spiking) by tuning four dimensionless parameters.

$$v' = 0.04v^2 + 5v + 140 - u + I$$

$$u' = a(bv - u)$$

$$\text{If } v \ge 30\text{ mV, then: } v \leftarrow c,\quad u \leftarrow u + d$$

- $v$: Membrane potential (in mV)
- $u$: Membrane recovery variable providing negative feedback (activation of $\text{K}^+$ and inactivation of $\text{Na}^+$ currents)
- $a$: Time scale of the recovery variable $u$
- $b$: Sensitivity of $u$ to subthreshold fluctuations in $v$
- $c$: After-spike reset value of the membrane potential $v$
- $d$: After-spike reset increment of the recovery variable $u$

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher) and `npm`

### Installation

```bash
git clone [https://github.com/navidvali/snn-simulator.git](https://github.com/navidvali/snn-simulator.git)
cd snn-simulator
npm install
npm run dev
```

Open the local URL displayed in your terminal (typically `http://localhost:5173/`) to launch the simulator.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
