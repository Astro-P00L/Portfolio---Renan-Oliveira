# An RF switching board for nanosensor measurements

[← All projects](../../../README.md) · **English** · [Português](README.pt-BR.md) · Electronics & instrumentation

**Technical University of Munich (TUM) · Chair of Nano and Quantum Sensors**<br>
**2025 · Bachelor’s thesis in Electrical and Computer Engineering · Grade 1.7 on the German scale**

I designed a circuit board that lets researchers select a sensor array electronically without disconnecting the chip from the test bench. The key question was whether the signal would retain enough quality for measurement after passing through the switch.

![Assembled board for nanomechanical sensor testing.](../../../assets/07.jpg)

*Assembled board for nanomechanical sensor testing.*

## The measurement problem

Each chip contained **nine arrays of 14 sensors**, for a total of 126 suspended structures called *nanostrings*. Their motion in response to physical stimuli can be measured electrically. Before this project, operators had to reconnect the measurement circuit by hand every time they switched arrays.

![Magnified view of a nanosensor array.](../../../assets/09.jpg)

*Magnified view of a nanosensor array.*

## From model to prototype

I modeled the sensors, microwave cavities and signal mixers in MATLAB and LTspice. The simulations allowed me to study how the readout circuit would behave in the current system and later in the new design before assembly.

![LTspice model of the readout circuit.](../../../assets/06.jpg)

*LTspice model of the readout circuit of original system of manual assembly.*

![Breadboard setup used during prototyping.](../../../assets/05.jpg)

*Breadboard setup used during prototyping.*

I designed a controlled-impedance (50 Ohms) printed circuit board (PCB) in KiCad and integrated an **Arduino-controlled 16:1 multiplexer**. The operator could select any of the nine arrays while keeping the chip connected.

![PCB component placement and trace routing.](../../../assets/10.jpg)

*PCB component placement and trace routing.*

## Bench validation

I soldered the prototypes and used an oscilloscope and a vector network analyzer (VNA) to evaluate the circuit response and the signal loss introduced by the multiplexer.

![Chip connections under a microscope.](../../../assets/08.jpg)

*Chip connections under a microscope.*

**Outcome** — Electronic switching preserved signal quality under the conditions tested. Researchers could switch arrays without rewiring the setup, reducing preparation time between measurements. The lab validated the board for further experiments.

[Read the thesis](https://drive.google.com/file/d/1_IEgLdh6F11zE1eqU1Qf7cRKvhmHRAco/view?usp=sharing)

---

[← All projects](../../../README.md) · [Skills & languages](../../../skills/README.md)
