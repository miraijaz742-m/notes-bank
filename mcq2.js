window.MCQ = window.MCQ || {};
window.MCQ.systematic = String.raw`
# Nodal Analysis
Nodal analysis is also known as:|The node voltage method|The mesh current method|The superposition method|The loop method
Nodal analysis is used to determine:|Unknown voltages at nodes in an electrical circuit|Unknown currents in meshes|Power factor of a circuit|Resonant frequency
# Principle: Kirchhoff’s Current Law
Nodal analysis is based on:|Kirchhoff’s Current Law (KCL)|Kirchhoff’s Voltage Law (KVL)|Thevenin’s theorem|Maximum power transfer theorem
At a node, KCL gives:|$\sum I = 0$|$\sum V = 0$|$V = IR$|$P = VI$
# Procedure
The first step in nodal analysis is:|Select a reference node (ground) and assign it a voltage of zero|Assign mesh currents clockwise|Apply KVL to each mesh|Short all voltage sources
In nodal analysis, KCL is applied at:|Each non-reference node|Only the reference node|Each mesh|Each loop
In nodal analysis, current through a resistor is written as:|$I = \frac{V}{R}$|$I = VR$|$I = \frac{R}{V}$|$I = V - R$
# Advantages
An advantage of nodal analysis is that it:|Helps determine unknown node voltages|Helps determine unknown loop currents only|Works only for single-loop circuits|Increases the number of equations
# Mesh Analysis
Mesh analysis is used to determine:|Unknown currents in the loops of a planar electrical circuit|Unknown voltages at nodes|The Q-point of a transistor|The power factor
A mesh is:|A closed loop that contains no other loops within it|Any point where elements meet|An open path between two nodes|A loop that contains other loops
# Principle: Kirchhoff’s Voltage Law
Mesh analysis is based on:|Kirchhoff’s Voltage Law (KVL)|Kirchhoff’s Current Law (KCL)|Norton’s theorem|Ohm’s law only
# Procedure
In mesh analysis, mesh currents are usually assigned in the:|Clockwise direction|Anticlockwise direction only|Direction of the largest source|Reverse of the voltage
For a resistor shared by two meshes with opposite currents, the drop in the direction of $I_1$ is:|$V = R(I_1 - I_2)$|$V = R(I_1 + I_2)$|$V = RI_1 I_2$|$V = \frac{I_1 - I_2}{R}$
# Advantages
An advantage of mesh analysis is that it:|Helps determine unknown loop currents|Helps determine only node voltages|Can be used only with current sources|Needs no equations
# Thevenin’s Theorem
Thevenin’s theorem replaces a linear bilateral two-terminal network by:|An equivalent voltage source connected in series with an equivalent resistance|An equivalent current source in parallel with an equivalent resistance|A single resistor only|A voltage source in parallel with a resistance
$V_{th}$ is called the:|Thevenin voltage|Norton voltage|Load voltage|Peak voltage
Thevenin’s theorem makes ___ calculations easier.|Load current|Power factor|Resonant frequency|Bandwidth
Load current using Thevenin’s theorem is:|$I_L = \frac{V_{th}}{R_{th} + R_L}$|$I_L = \frac{V_{th}}{R_{th} - R_L}$|$I_L = V_{th}(R_{th}+R_L)$|$I_L = I_N \frac{R_N}{R_N + R_L}$
# Norton’s Theorem
Norton’s theorem replaces a linear bilateral two-terminal network by:|An equivalent current source connected in parallel with an equivalent resistance|An equivalent voltage source in series with an equivalent resistance|A single capacitor|A current source in series with a resistance
$I_N$ is called the:|Norton current|Thevenin current|Load current|Base current
Load current using Norton’s theorem is:|$I_L = I_N \frac{R_N}{R_N + R_L}$|$I_L = I_N \frac{R_L}{R_N + R_L}$|$I_L = \frac{V_{th}}{R_{th} + R_L}$|$I_L = I_N (R_N + R_L)$
# Remember
Thevenin and Norton equivalents are:|Thevenin: voltage source in series with resistance; Norton: current source in parallel with resistance|Thevenin: current source in parallel; Norton: voltage source in series|Both: voltage source in series|Both: current source in parallel
# Maximum Power Transfer Theorem
A load receives maximum power when:|The load resistance equals the internal (Thevenin) resistance of the source network|The load resistance is zero|The load resistance is infinite|The load resistance is twice the Thevenin resistance
The condition for maximum power transfer in a DC circuit is:|$R_L = R_{th}$|$R_L = 2R_{th}$|$R_L = 0$|$R_L = \frac{R_{th}}{2}$
The maximum power delivered to the load is:|$P_{max} = \frac{V_{th}^2}{4R_{th}}$|$P_{max} = \frac{V_{th}^2}{R_{th}}$|$P_{max} = \frac{V_{th}^2}{2R_{th}}$|$P_{max} = 4V_{th}R_{th}$
The maximum power transfer theorem is useful in:|Communication systems, electronic circuits and impedance matching|Only battery charging|Only rectifiers|Only power factor correction
# Bipolar Junction Transistor (BJT)
A BJT is a three-terminal semiconductor device used for:|Amplification and switching of electrical signals|Only rectification|Only storing charge|Only measuring current
A BJT is called bipolar because:|Both electrons and holes participate in the conduction of current|It has two terminals|It works on two supplies|Only electrons conduct current
The three regions of a BJT are:|Emitter, Base and Collector|Gate, Source and Drain|Anode, Cathode and Gate|Primary, Secondary and Core
BJT is mainly classified into:|NPN and PNP transistors|N-channel and P-channel|JFET and MOSFET|CE and CB
The important current relation in a BJT is:|$I_E = I_B + I_C$|$I_C = I_B + I_E$|$I_B = I_E + I_C$|$I_E = I_B - I_C$
An NPN transistor consists of:|Two N-type layers separated by a thin P-type layer|Two P-type layers separated by a thin N-type layer|Three N-type layers|One N-type and one P-type layer
A PNP transistor consists of:|Two P-type layers separated by a thin N-type layer|Two N-type layers separated by a thin P-type layer|Three P-type layers|Only intrinsic layers
# Transistor Configurations (CE, CB and CC)
A transistor configuration refers to:|The way a transistor is connected in an electronic circuit|The doping of the transistor|The size of the transistor|The material of the transistor
# 1. Common Emitter (CE) Configuration
In the CE configuration, the terminal common to input and output is the:|Emitter|Base|Collector|Gate
The CE configuration provides:|High current and voltage gain, widely used for signal amplification|Current gain less than one|Voltage gain of approximately 1|No gain
# 2. Common Base (CB) Configuration
In the CB configuration, the common terminal is the:|Base|Emitter|Collector|Drain
The CB configuration provides:|High voltage gain, low input resistance and current gain less than one|High current gain and high input resistance|Voltage gain of approximately 1|Low voltage gain and high input resistance
# 3. Common Collector (CC) Configuration
In the CC configuration, the common terminal is the:|Collector|Base|Emitter|Source
The Common Collector configuration is also known as:|Emitter Follower|Base Follower|Collector Follower|Source Follower
The CC configuration provides:|High current gain and high input resistance|Current gain less than one|Low input resistance|High voltage gain
# Comparison of Three Configurations
The voltage gain of the CC configuration is:|Approximately 1|High|Less than 1 but very high|Zero
The phase difference between input and output in CE is:|180°|0°|90°|45°
The configuration with low input resistance is:|CB|CE|CC|All of them
The main application of CC is:|Impedance matching|Amplifiers|High-frequency circuits|Rectification
The main application of CB is:|High-frequency circuits|Impedance matching|Rectification|Voltage regulation
The configuration with low output resistance is:|CC|CE|CB|CE and CB
# Q-Point (Quiescent Point)
The Q-point is:|The operating point of a transistor when no input signal is applied|The point of maximum signal|The breakdown point|The point of saturation only
The Q-point represents:|The DC collector current ($I_C$) and collector-emitter voltage ($V_{CE}$)|The AC base current and base voltage|The peak output voltage|The power gain
The Q-point is also known as the:|Operating Point|Breakdown Point|Cut-off Point|Knee Point
# Transistor as an Amplifier
A transistor works as an amplifier when it:|Increases the strength or amplitude of a weak electrical signal|Switches fully ON and OFF|Converts AC into DC|Blocks all current
As an amplifier, a transistor operates in the:|Active region|Cut-off region|Saturation region|Breakdown region
In the active region:|A small change in base current produces a larger change in collector current|A large change in base current produces no change|Collector current is zero|The transistor is fully ON
# Transistor as a Switch / Inverter
A transistor works as a switch by operating in:|Cut-off and saturation|Active region only|Breakdown region|Reverse active region only
In the cut-off region, the transistor:|Remains OFF and no collector current flows|Becomes fully ON|Amplifies the signal|Breaks down
In the saturation region, the transistor:|Becomes fully ON and allows current to flow|Remains OFF|Works as an amplifier|Has no collector current
As an inverter, a HIGH input gives:|LOW output|HIGH output|No output|Double output
# Field Effect Transistor (FET)
In a FET, the flow of current is controlled by:|An electric field|A magnetic field|The base current|Light
A FET is a:|Voltage-controlled device|Current-controlled device|Light-controlled device|Temperature-controlled device
The three terminals of a FET are:|Gate, Source and Drain|Emitter, Base and Collector|Anode, Cathode and Gate|Input, Output and Ground
# MOSFET
In a MOSFET, the current between Drain and Source is controlled by:|The voltage applied to the Gate terminal|The current in the Base|The Drain voltage only|The Source current
A MOSFET has:|Very high input impedance|Very low input impedance|Zero input impedance|Input impedance equal to output impedance
`;
window.MCQ.ac = String.raw`
# Sinusoidal Signal
A sinusoidal signal varies smoothly with time according to:|A sine or cosine function|A square function|A straight line|An exponential function
A sinusoidal signal:|Repeats its waveform after a fixed interval of time|Never repeats|Changes only once|Has no fixed period
# 1. Mathematical Representation
A sinusoidal voltage is represented by:|$v(t) = V_m \sin(\omega t + \phi)$|$v(t) = V_m \cos(t/\omega)$|$v(t) = V_m \omega t$|$v(t) = V_m + \sin\phi$
In $v(t) = V_m \sin(\omega t + \phi)$, $V_m$ is the:|Maximum or peak voltage|Instantaneous voltage|RMS voltage|Average voltage
In the sinusoidal equation, $\phi$ is the:|Phase angle|Angular frequency|Time period|Peak value
In the sinusoidal equation, $\omega$ is the:|Angular frequency|Phase angle|Instantaneous voltage|Time
# 2. Properties of Sinusoidal Signals
Amplitude is:|The maximum value reached by a sinusoidal signal from its zero reference level|The time required for one cycle|The number of cycles in one second|The angular position of the signal
The Time Period (T) is:|The time required to complete one full cycle|The number of cycles per second|The maximum value of the signal|The phase difference
Frequency is the number of complete cycles in one second, and its unit is:|Hertz (Hz)|Second (s)|Radian (rad)|Volt (V)
The time period in terms of frequency is:|$T = \frac{1}{f}$|$T = f$|$T = 2\pi f$|$T = f^2$
Angular frequency is:|$\omega = 2\pi f$|$\omega = \frac{f}{2\pi}$|$\omega = \frac{1}{f}$|$\omega = \pi f$
Phase (φ) is:|The angular position of a sinusoidal signal with respect to a reference point|The maximum value of the signal|The time for one cycle|The value at a particular instant
Instantaneous value is:|The value of voltage or current at a particular instant of time|The maximum value|The effective value|The average over one cycle
# 3. Important Values
The peak-to-peak value is:|$2V_m$|$V_m$|$\frac{V_m}{\sqrt{2}}$|$0$
The average value of a sinusoid over one complete cycle is:|$0$|$V_m$|$2V_m$|$\frac{V_m}{\sqrt{2}}$
The RMS value is the:|Effective value of AC voltage|Maximum signal value|Average over one complete cycle|Difference between peaks
# 4. Relationship Between Frequency and Time Period
Frequency and time period are:|Inversely proportional|Directly proportional|Equal|Unrelated
Higher frequency means:|Shorter time period|Longer time period|Same time period|Zero time period
# Summary
The characteristics of a sinusoidal signal are determined by:|Amplitude, frequency, time period, angular frequency and phase|Only resistance and reactance|Only power factor|Only peak value
# Average Value
The average value of a sinusoidal signal is:|The arithmetic mean of its instantaneous values over a specified interval|The effective value producing the same heating|The maximum value|Half the peak-to-peak value
The average value for a half-cycle is:|$V_{\mathrm{avg}} = \frac{2V_m}{\pi} \approx 0.637V_m$|$V_{\mathrm{avg}} = \frac{V_m}{\sqrt{2}} \approx 0.707V_m$|$V_{\mathrm{avg}} = 0$|$V_{\mathrm{avg}} = 2V_m$
# RMS Value
The RMS value is the value of AC that:|Produces the same heating effect as an equivalent DC signal|Equals the peak value|Is the arithmetic mean over a half cycle|Is always zero
The RMS value is:|$V_{\mathrm{rms}} = \frac{V_m}{\sqrt{2}} \approx 0.707V_m$|$V_{\mathrm{rms}} = \frac{2V_m}{\pi} \approx 0.637V_m$|$V_{\mathrm{rms}} = \sqrt{2}V_m$|$V_{\mathrm{rms}} = 2V_m$
# 1. Impedance of RLC Elements
Impedance is the combined effect of:|Resistance and reactance, measured in Ohms (Ω)|Voltage and current, measured in Watts|Charge and time, measured in Coulombs|Inductance and capacitance, measured in Henry
# A. Impedance of Resistance (R)
In a purely resistive AC circuit, voltage and current are:|In the same phase|90° out of phase|180° out of phase|45° out of phase
The impedance of a resistor is:|$Z_R = R$|$Z_R = j\omega R$|$Z_R = \frac{1}{j\omega R}$|$Z_R = 0$
# B. Impedance of Inductance (L)
An inductor opposes changes in current due to:|The induced back EMF|Heat produced|The electric field|The dielectric
In a purely inductive circuit:|Current lags behind voltage by $90^\circ$|Current leads voltage by $90^\circ$|Current and voltage are in phase|Current lags by $180^\circ$
The impedance of an inductor is:|$Z_L = j\omega L$|$Z_L = \frac{1}{j\omega L}$|$Z_L = \omega L^2$|$Z_L = -j\omega L$
# C. Impedance of Capacitance (C)
A capacitor opposes changes in:|Voltage|Current|Frequency|Resistance
In a purely capacitive circuit:|Current leads voltage by $90^\circ$|Current lags voltage by $90^\circ$|Current and voltage are in phase|Current leads by $180^\circ$
The impedance of a capacitor is:|$Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C}$|$Z_C = j\omega C$|$Z_C = \omega C$|$Z_C = \frac{j}{\omega C}$
# 2. Complex Impedance
Complex impedance is expressed as:|$Z = R + jX$|$Z = R - X$|$Z = jR + X$|$Z = RX$
In $Z = R + jX$, the real part is:|Resistance|Reactance|Impedance|Admittance
The imaginary operator j equals:|$\sqrt{-1}$|$-1$|$1$|$\sqrt{2}$
# Complex Impedance of a Series RLC Circuit
In a series RLC circuit, the impedances are:|Added to obtain the total complex impedance|Multiplied|Taken in reciprocal sum|Subtracted from R
The total impedance of a series RLC circuit is:|$Z = R + j(X_L - X_C)$|$Z = R + j(X_L + X_C)$|$Z = R - j(X_L + X_C)$|$Z = R(X_L - X_C)$
Inductive reactance is:|$X_L = \omega L = 2\pi fL$|$X_L = \frac{1}{2\pi fL}$|$X_L = \frac{1}{\omega C}$|$X_L = 2\pi fC$
# Magnitude of Complex Impedance
The magnitude of complex impedance is:|$|Z| = \sqrt{R^2 + (X_L - X_C)^2}$|$|Z| = R + X_L - X_C$|$|Z| = \sqrt{R^2 - (X_L - X_C)^2}$|$|Z| = R^2 + X_L^2$
# Phase Angle
The phase angle of a series RLC circuit is:|$\phi = \tan^{-1}\left(\frac{X_L - X_C}{R}\right)$|$\phi = \tan^{-1}\left(\frac{R}{X_L - X_C}\right)$|$\phi = \sin^{-1}\left(\frac{X_L}{R}\right)$|$\phi = \cos^{-1}(X_L X_C)$
# Nature of a Series RLC Circuit
When $X_L > X_C$, the circuit is:|Inductive, and current lags behind voltage|Capacitive, and current leads voltage|Resonant|Purely resistive
When $X_C > X_L$, the circuit is:|Capacitive, and current leads voltage|Inductive, and current lags voltage|Resonant|Open
When $X_L = X_C$, the circuit is:|Resonant, and impedance is purely resistive|Inductive|Capacitive|Short-circuited
# AC Power and Power Factor
Due to the phase difference in AC, power is divided into:|Real power, reactive power and apparent power|Peak, average and RMS power|Input, output and lost power|DC, AC and mixed power
# 1. Real Power (P)
Real power is:|The actual power consumed to perform useful work|Power moving between source and reactive components|The total power supplied by the source|Power wasted in capacitors
The unit of real power is:|Watt (W)|VAR|VA|Joule
Real power is given by:|$P = VI\cos\phi$|$P = VI\sin\phi$|$P = VI$|$P = VI\tan\phi$
# 2. Reactive Power (Q)
Reactive power is the power that:|Continuously moves between the source and reactive components and does not perform useful work|Is consumed to do useful work|Is the total power supplied|Is lost as heat in resistors
The unit of reactive power is:|VAR (Volt-Ampere Reactive)|Watt (W)|VA (Volt-Ampere)|Joule (J)
Reactive power is given by:|$Q = VI\sin\phi$|$Q = VI\cos\phi$|$Q = VI$|$Q = \frac{V}{I}$
# 3. Apparent Power (S)
Apparent power is:|The total power supplied by the source in an AC circuit|The power that does useful work|The power stored in inductors only|The power lost in lines
The unit of apparent power is:|VA (Volt-Ampere)|Watt (W)|VAR|Hertz
Apparent power is:|$S = VI$|$S = VI\cos\phi$|$S = VI\sin\phi$|$S = P - Q$
# 4. Power Triangle
The power triangle relationship is:|$S^2 = P^2 + Q^2$|$P^2 = S^2 + Q^2$|$S = P + Q$|$Q^2 = P^2 + S^2$
In the power triangle, the hypotenuse is:|Apparent Power (S)|Real Power (P)|Reactive Power (Q)|Phase angle
In the power triangle, the base is:|Real Power (P)|Reactive Power (Q)|Apparent Power (S)|Power factor
# 5. Power Factor
Power factor is the ratio of:|Real power to apparent power|Apparent power to real power|Reactive power to real power|Voltage to current
Power factor is:|$PF = \cos\phi = \frac{P}{S}$|$PF = \sin\phi = \frac{Q}{S}$|$PF = \tan\phi = \frac{Q}{P}$|$PF = \frac{S}{P}$
Unity power factor means:|$PF = 1$|$PF = 0$|$PF = 0.5$|$PF = -1$
# 6. Power Factor Correction
Power factor correction is generally done by:|Reducing the reactive power|Increasing the reactive power|Increasing the resistance|Reducing the voltage
In inductive loads, power factor is usually low because:|Current lags behind voltage|Current leads voltage|Voltage is zero|Resistance is high
To correct power factor, capacitor banks are connected:|In parallel with the loads|In series with the loads|Across the transformer core|Only at the generator
The required capacitor reactive power is:|$Q_C = P(\tan\phi_1 - \tan\phi_2)$|$Q_C = P(\cos\phi_1 - \cos\phi_2)$|$Q_C = P(\tan\phi_2 + \tan\phi_1)$|$Q_C = S\sin\phi$
# Advantages of Power Factor Correction
An advantage of power factor correction is that it:|Reduces current drawn from the supply|Increases reactive power demand|Increases power losses|Reduces efficiency
# 1. Resonance in an RLC Circuit
Resonance occurs when:|Inductive reactance becomes equal to capacitive reactance|Resistance becomes zero|Current becomes zero|Voltage becomes maximum
At resonance, the circuit behaves as:|A purely resistive circuit|A purely inductive circuit|A purely capacitive circuit|An open circuit
# 2. Series Resonance
At series resonance:|Impedance becomes minimum and equal to resistance, while current becomes maximum|Impedance becomes maximum and current minimum|Current becomes zero|Impedance becomes infinite
Current at series resonance is:|$I_{\max} = \frac{V}{R}$|$I_{\max} = VR$|$I_{\max} = \frac{R}{V}$|$I_{\max} = 0$
# 3. Parallel Resonance
At parallel resonance:|Impedance becomes maximum and supply current becomes minimum|Impedance becomes minimum and current maximum|Power factor becomes zero|Current becomes infinite
The power factor at parallel resonance is:|Unity|Zero|Lagging|Leading
# 4. Resonant Frequency
The resonant frequency is:|$f_r = \frac{1}{2\pi\sqrt{LC}}$|$f_r = 2\pi\sqrt{LC}$|$f_r = \frac{1}{2\pi LC}$|$f_r = \frac{\sqrt{LC}}{2\pi}$
# 5. Quality Factor (Q-Factor)
Quality factor is a measure of:|The sharpness or selectivity of resonance|The power consumed|The phase angle|The average value
For a series RLC circuit, Q equals:|$Q = \frac{\omega_r L}{R}$|$Q = \frac{R}{\omega_r L}$|$Q = \omega_r LR$|$Q = \frac{\omega_r C}{R}$
A higher Q-factor indicates:|Sharper resonance and a narrower bandwidth|Flatter resonance and wider bandwidth|No resonance|Lower selectivity
# 6. Bandwidth
Bandwidth is the range of frequencies between:|The lower and upper half-power frequencies|Zero and resonant frequency|Resonant frequency and infinity|Two resonant frequencies
Bandwidth is:|$BW = f_2 - f_1$|$BW = f_2 + f_1$|$BW = f_1 f_2$|$BW = \frac{f_2}{f_1}$
For a series RLC circuit, bandwidth is:|$BW = \frac{R}{2\pi L}$|$BW = \frac{2\pi L}{R}$|$BW = 2\pi LR$|$BW = \frac{L}{2\pi R}$
# 7. Relationship Between Q-Factor and Bandwidth
Q-factor and bandwidth are:|Inversely proportional|Directly proportional|Equal|Unrelated
The relation between Q and bandwidth is:|$Q = \frac{f_r}{BW}$|$Q = f_r \times BW$|$Q = \frac{BW}{f_r}$|$Q = f_r - BW$
# 8. Difference Between Series and Parallel Resonance
A series resonant circuit acts as:|An acceptor circuit|A rejector circuit|An open circuit|A rectifier
A parallel resonant circuit acts as:|A rejector circuit|An acceptor circuit|A short circuit|An amplifier
At both series and parallel resonance, voltage and current are:|In phase|90° out of phase|180° out of phase|Zero
`;
