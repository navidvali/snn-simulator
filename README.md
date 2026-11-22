# SNN Simulator

A Spiking Neural Network (SNN) simulator for modeling, running, and visualizing biologically inspired spiking neurons and network dynamics.

## Overview

This project simulates spiking neural networks by tracking membrane potentials over discrete time steps, firing spikes when neurons cross a threshold, and propagating weighted signals across synapses. It is designed to make experimenting with neuron models, network topologies, and spike-based learning rules straightforward.

## Screenshots

<!-- Replace the paths below with the actual image files in your repository (e.g., docs/images/...) -->

| Network Activity / Raster Plot | Membrane Potential & Parameters |
| :---: | :---: |
| ![Spike Raster Plot](assets/screenshot-raster.png) | ![Membrane Potential](assets/screenshot-membrane.png) |

## Features

- **Neuron Models:** Simulate Leaky Integrate-and-Fire (LIF) *(update with your supported models, e.g., Izhikevich, Hodgkin-Huxley)*
- **Synaptic Dynamics:** Configurable weights, delays, and plasticity rules *(e.g., STDP)*
- **Visualization:** Real-time or post-run plots of spike trains, raster plots, and membrane voltage traces
- **Configurable Parameters:** Easily adjust time step (`dt`), threshold, resting potential, and input currents

## Getting Started

### Prerequisites

- *(e.g., Python 3.10+ / Node.js 18+ / C++17)*

### Installation

```bash
git clone [https://github.com/navidvali/snn-simulator.git](https://github.com/navidvali/snn-simulator.git)
cd snn-simulator
# Install dependencies (update for your stack)
pip install -r requirements.txt
