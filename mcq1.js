// Theory MCQs for chapter 1. "# heading" must match a heading in notes.js (in order).
// Each line: question|correct answer|wrong|wrong|wrong   ($...$ = formula)
window.MCQ = window.MCQ || {};
window.MCQ.fundamentals = String.raw`
# 1. Electrical Quantities
Electrical quantities are:|The physical properties used to describe the behaviour of an electrical circuit|The components used to build an electrical circuit|The instruments used to measure current only|The laws used to analyse a closed loop
Electrical quantities help us understand:|How electric charge flows, how energy is transferred and how electrical components behave|Only how resistors convert energy into heat|Only how batteries are recharged|Only how transformers change voltage
# 1.1 Electric Charge (Q)
Electric charge is defined as:|A fundamental property of matter responsible for electrical effects|The rate of flow of electric current|The opposition to the flow of current|The energy required to move a unit charge
Electric charge is carried by particles such as:|Electrons and protons|Photons and neutrons|Ions only|Holes only
The SI unit of electric charge is:|Coulomb (C)|Ampere (A)|Volt (V)|Joule (J)
The formula for electric charge is:|$Q = It$|$Q = I/t$|$Q = VI$|$Q = V/R$
# 1.2 Electric Current (I)
Electric current is:|The rate of flow of electric charge through a conductor|The electrical potential difference between two points|The ability of a capacitor to store charge|The total opposition offered to alternating current
Electric current indicates:|How much charge passes through a given cross-section per unit time|How much energy is stored in a magnetic field|How much voltage is dropped across a resistor|How fast voltage changes with time
The SI unit of electric current is:|Ampere (A)|Coulomb (C)|Volt (V)|Ohm (Ω)
The formula for electric current is:|$I = \frac{Q}{t}$|$I = Qt$|$I = \frac{W}{Q}$|$I = VR$
# 1.3 Voltage (V)
Voltage is:|The electrical potential difference between two points in a circuit|The rate of flow of electric charge|The opposition to the flow of current|The total charge in a conductor
Voltage represents:|The amount of energy required to move a unit charge between two points|The amount of charge passing per unit time|The heat produced in a resistor|The number of electrons in a conductor
The SI unit of voltage is:|Volt (V)|Watt (W)|Ampere (A)|Joule (J)
The formula for voltage is:|$V = \frac{W}{Q}$|$V = WQ$|$V = \frac{Q}{t}$|$V = \frac{1}{R}$
# 1.4 Electric Potential
Electric potential at a point is:|The work done per unit positive charge in bringing it from a reference point to that location|The current flowing through that point|The resistance at that point|The charge stored at that point
The SI unit of electric potential is:|Volt (V)|Coulomb (C)|Henry (H)|Siemens (S)
# 1.5 Resistance (R)
Resistance is the property of an electrical component that:|Opposes the flow of electric current|Allows electric current to flow easily|Stores energy in a magnetic field|Stores charge in an electric field
Resistance causes electrical energy to be converted into:|Heat|Light only|Magnetic energy|Chemical energy
The SI unit of resistance is:|Ohm (Ω)|Siemens (S)|Henry (H)|Farad (F)
The formula for resistance is:|$R = \frac{V}{I}$|$R = VI$|$R = \frac{I}{V}$|$R = \frac{1}{G^2}$
# 1.6 Conductance (G)
Conductance is:|The ability of a material or component to allow electric current to flow|The property that opposes the flow of current|The ability to store charge|The opposition to alternating current
Conductance is the reciprocal of:|Resistance|Capacitance|Inductance|Voltage
The SI unit of conductance is:|Siemens (S)|Ohm (Ω)|Farad (F)|Henry (H)
The formula for conductance is:|$G = \frac{1}{R}$|$G = R$|$G = \frac{V}{I}$|$G = IR$
# 1.7 Electrical Power (P)
Electrical power is:|The rate at which electrical energy is consumed or converted into another form of energy in a circuit|The total electrical work done over a period of time|The opposition offered by a circuit|The charge stored per unit voltage
The SI unit of electrical power is:|Watt (W)|Joule (J)|Volt (V)|Coulomb (C)
The basic formula for electrical power is:|$P = VI$|$P = \frac{V}{I}$|$P = Pt$|$P = \frac{W}{Q}$
Other forms of the power formula are:|$P = I^2R = \frac{V^2}{R}$|$P = IR^2 = \frac{R^2}{V}$|$P = I^2V = \frac{R^2}{I}$|$P = VR = \frac{I}{R}$
# 1.8 Electrical Energy (E)
Electrical energy is:|The total amount of electrical work done or energy consumed by an electrical device over a period of time|The rate at which electrical energy is consumed|The potential difference between two points|The charge flowing per second
The SI unit of electrical energy is:|Joule (J)|Watt (W)|Volt (V)|Henry (H)
The formulas for electrical energy are:|$E = Pt$ and $E = VIt$|$E = P/t$ and $E = VI/t$|$E = VI$ and $E = IR$|$E = Q/t$ and $E = W/Q$
# 1.9 Inductance (L)
Inductance is the property of an electrical component that:|Opposes changes in electric current by producing an induced EMF|Opposes the flow of steady current by producing heat|Stores charge between two plates|Allows current in one direction only
An inductor stores energy in its:|Magnetic field|Electric field|Dielectric|Chemical cells
The SI unit of inductance is:|Henry (H)|Farad (F)|Ohm (Ω)|Siemens (S)
The formula for voltage across an inductor is:|$V = L\frac{di}{dt}$|$V = \frac{L}{i}$|$V = Li$|$V = \frac{1}{L}\frac{di}{dt}$
# 1.10 Capacitance (C)
Capacitance is the ability of a capacitor to:|Store electric charge and electrical energy in an electric field|Store energy in a magnetic field|Oppose changes in current|Convert electrical energy into heat
The SI unit of capacitance is:|Farad (F)|Henry (H)|Ohm (Ω)|Coulomb (C)
The formula for capacitance is:|$C = \frac{Q}{V}$|$C = QV$|$C = \frac{V}{Q}$|$C = \frac{Q}{t}$
# 1.11 Reactance (X)
Reactance is the opposition offered by:|Inductors and capacitors to the flow of alternating current|Resistors to the flow of direct current|Batteries to charging current|Conductors to the flow of electrons only
Unlike resistance, reactance is associated with:|Energy storage and release|Conversion of energy into heat|Conversion of chemical energy|Measurement of current
The SI unit of reactance is:|Ohm (Ω)|Henry (H)|Farad (F)|Siemens (S)
The formula for inductive reactance is:|$X_L = 2\pi fL$|$X_L = \frac{1}{2\pi fL}$|$X_L = 2\pi fC$|$X_L = \frac{L}{2\pi f}$
The formula for capacitive reactance is:|$X_C = \frac{1}{2\pi fC}$|$X_C = 2\pi fC$|$X_C = \frac{1}{2\pi fL}$|$X_C = \frac{C}{2\pi f}$
# 1.12 Impedance (Z)
Impedance is:|The total opposition offered by an AC circuit to the flow of alternating current|The opposition offered only by inductors|The rate of flow of charge|The ability to store charge
Impedance consists of:|Resistance and reactance|Resistance and conductance|Capacitance and charge|Voltage and current
The SI unit of impedance is:|Ohm (Ω)|Watt (W)|Henry (H)|Farad (F)
The formula for impedance is:|$Z = \sqrt{R^2 + X^2}$|$Z = R + X$|$Z = R^2 + X^2$|$Z = \sqrt{R^2 - X^2}$
# 2. Basic Circuit Terminologies
An electrical circuit consists of:|Interconnected electrical components through which current flows|A single component with no connections|Only voltage sources|Only measuring instruments
# 2.1 Branch
A branch is:|A part of an electrical circuit containing one or more components connected between two nodes|A point where three or more branches meet|Any closed path in a circuit|A continuous route connecting two points
In a series branch:|The same current flows through all components|The same voltage appears across all components|No current flows|Current divides among the components
# 2.2 Node
A node is:|A point in an electrical circuit where two or more circuit elements are connected|A closed path that starts and ends at the same point|A part of a circuit between two junctions|A point where current is always zero
All points belonging to the same node have:|The same electrical potential|Different electrical potentials|The same current|Zero resistance between them and the source
# 2.3 Junction
A junction is a point where:|Three or more branches meet and current can divide or combine|Only two elements are connected|A loop starts and ends|The voltage is always zero
# 2.4 Path
A path is:|A continuous route through a circuit that connects two points without breaking the electrical connection|A closed path that returns to the same point|A point where branches meet|A component between two nodes
# 2.5 Loop
A loop is:|Any closed path in an electrical circuit that starts and ends at the same point|An open route between two points|A point where three branches meet|A component connected between two nodes
# 2.6 Linear and Non-Linear Elements
Linear elements are components whose voltage-current relationship:|Follows a linear relationship|Does not follow a straight-line relationship|Changes with the direction of current|Depends only on temperature
The parameters of linear elements:|Remain constant under given operating conditions|Change with voltage or current|Change when current is reversed|Are always zero
Examples of linear elements are:|Ideal resistor, inductor and capacitor|Diode and transistor|Battery and diode|Transistor and transformer
Non-linear elements are components whose voltage-current relationship:|Does not follow a straight-line relationship|Follows a linear relationship|Is the same in both directions|Is always zero
In non-linear elements:|Resistance or characteristics change with voltage or current|Parameters remain constant|Behaviour is the same in both directions|No current can flow
Examples of non-linear elements are:|Diode and transistor|Resistor, inductor and capacitor|Ideal resistor and capacitor|Inductor and transformer
# 2.7 Bilateral and Unilateral Elements
Bilateral elements are components that:|Behave in the same way when the direction of current or voltage is reversed|Behave differently when the direction of current is reversed|Allow current in one direction only|Have no voltage-current relationship
Examples of bilateral elements are:|Resistor, inductor and capacitor|Diode and transistor|Diode and battery|Transistor and photodiode
Unilateral elements are components whose:|Behaviour changes when the direction of current or voltage is reversed|Behaviour is the same in both directions|Parameters are always constant|Resistance is always zero
Examples of unilateral elements are:|Diode and transistor|Resistor, inductor and capacitor|Resistor and capacitor|Inductor and resistor
# 3. Electrical Components
Electrical components are:|The basic building blocks of an electrical circuit|The laws used to analyse circuits|The units used to measure quantities|The paths through which current flows
Electrical components are used to:|Control current, store energy, measure electrical quantities and supply electrical power|Only measure resistance|Only convert AC into DC|Only store charge
# 3.1 Resistor
A resistor is a passive component that:|Opposes the flow of electric current and converts electrical energy into heat|Stores energy in an electric field|Stores energy in a magnetic field|Transfers energy by electromagnetic induction
The function of a resistor is:|It controls current and produces voltage drops in a circuit|It stores charge and filters signals|It is used in filters and transformers|It increases or decreases AC voltage
The relation used for a resistor is:|$V = IR$|$C = \frac{Q}{V}$|$V = L\frac{di}{dt}$|$P = VI$
# 3.2 Capacitor
A capacitor stores electrical energy in:|An electric field between two conducting plates separated by a dielectric|A magnetic field around a coil|Chemical cells|A transformer core
The insulating material between capacitor plates is called:|Dielectric|Conductor|Core|Electrolyte
The function of a capacitor is:|It stores charge, filters signals and blocks steady-state DC while allowing AC to pass depending on frequency|It controls current and produces voltage drops|It increases or decreases AC voltage|It opposes changes in current
# 3.3 Inductor
An inductor is a passive component that stores energy in:|A magnetic field when electric current flows through it|An electric field between plates|A dielectric material|Chemical reactions
An inductor opposes:|Changes in current|Steady DC voltage|Changes in voltage only|The flow of all charge
An inductor is used in:|Filters, transformers and energy-storage circuits|Only voltage dividers|Only batteries|Only ammeters
# 3.4 Electrical Meters
Electrical meters are:|Measuring instruments used to measure different electrical quantities in a circuit|Sources that supply energy|Components that store energy|Devices that convert AC into DC
An ammeter measures ___ and is connected in ___.|Current, series|Voltage, parallel|Resistance, series|Power, parallel
A voltmeter measures ___ and is connected in ___.|Voltage, parallel|Current, series|Resistance, series|Power, series
An ohmmeter measures resistance and is connected:|Across component, with power off|In series, with power on|In parallel, with power on|Current coil in series
A wattmeter is connected with:|Current coil in series, voltage coil in parallel|Current coil in parallel, voltage coil in series|Both coils in series|Both coils in parallel
# 3.5 Transformer
A transformer is a static device that transfers electrical energy from one AC circuit to another through:|Electromagnetic induction|Electrostatic induction|Chemical reaction|Direct conduction
A transformer is used to:|Increase or decrease AC voltage|Convert AC into DC|Store charge|Increase DC voltage
A step-up transformer:|Increases voltage|Decreases voltage|Converts DC to AC|Stores energy
A step-down transformer:|Decreases voltage|Increases voltage|Converts AC to DC|Increases frequency
For an ideal transformer:|$\frac{V_1}{V_2} = \frac{N_1}{N_2}$|$\frac{V_1}{V_2} = \frac{N_2}{N_1}$|$V_1 V_2 = N_1 N_2$|$\frac{V_1}{N_2} = \frac{V_2}{N_1}$
In the transformer formula, N₁ and N₂ are:|The primary and secondary turns|The primary and secondary voltages|The input and output currents|The number of cores
# 4. Voltage and Current Sources
A source is an electrical element that:|Supplies electrical energy to a circuit|Only consumes electrical energy|Measures electrical quantities|Opposes the flow of current
Sources are mainly classified into:|Voltage sources and current sources|Primary and secondary sources|Linear and non-linear sources|Series and parallel sources
# 4.1 Voltage Source
A voltage source is a device that:|Maintains a specified voltage across its terminals and supplies current to the connected circuit|Supplies a specified current regardless of voltage|Measures voltage across a component|Stores energy in a magnetic field
An ideal voltage source supplies:|Constant voltage even when the current drawn from it changes|Constant current regardless of the voltage|Voltage that falls with load current|No current to the load
The internal resistance of an ideal voltage source is:|Zero|Infinite|Large but finite|Equal to the load resistance
A practical voltage source has:|A small internal resistance connected in series with an ideal voltage source|A large internal resistance in parallel with an ideal current source|No internal resistance|An infinite internal resistance
In a practical voltage source, the terminal voltage:|Decreases when load current increases|Increases when load current increases|Stays constant at all loads|Becomes infinite at full load
# 4.2 Current Source
A current source supplies:|A specified current to a circuit, regardless of the voltage across its terminals|A specified voltage regardless of current|Energy only to capacitors|Current only in one half-cycle
The internal resistance of an ideal current source is:|Infinite|Zero|Small|Equal to the load resistance
A practical current source has:|A large but finite internal resistance connected in parallel with an ideal current source|A small internal resistance in series with an ideal voltage source|Zero internal resistance|No internal resistance at all
# 5. Independent and Dependent Sources
Sources are classified into independent and dependent sources based on:|How their output is determined|Their size|Their internal resistance|Whether they are AC or DC
# 5.1 Independent Sources
An independent source supplies a voltage or current that:|Does not depend on any other voltage or current in the circuit|Depends on another voltage in the circuit|Depends on another current in the circuit|Changes with the load only
Examples of independent sources are:|Battery, ideal DC voltage source and ideal current source|VCVS and CCCS|Transistors|Diode and transistor
# 5.2 Dependent Sources (Controlled Sources)
A dependent source is one whose output:|Depends on another voltage or current present elsewhere in the circuit|Never changes|Depends only on temperature|Does not depend on the circuit
Dependent sources are commonly used to represent:|Active electronic devices such as transistors|Batteries|Resistors|Transformers
Which of these is a type of dependent source?|Voltage-Controlled Voltage Source (VCVS)|Ideal DC voltage source|Battery|Lithium-ion cell
The four types of dependent sources are:|VCVS, VCCS, CCVS and CCCS|VCVS, DC, AC and CCCS|Primary, secondary, ideal and practical|Series, parallel, star and delta
CCCS stands for:|Current-Controlled Current Source|Capacitor-Controlled Current Source|Current-Controlled Capacitor Source|Constant-Current Circuit Source
# Batteries: Types, Symbols, Parameters and Modelling
# 1. Introduction to Batteries
A battery is an electrochemical device that converts:|Chemical energy into electrical energy through chemical reactions|Electrical energy into heat|Mechanical energy into electrical energy|Light energy into electrical energy
Batteries are commonly used in:|Portable devices, vehicles and backup power systems|Only power stations|Only transformers|Only rectifiers
A battery consists of:|One or more electrochemical cells connected together to provide the required voltage and current|Two parallel plates and a dielectric|A coil wound on a core|Four diodes in a bridge
# 2. Types of Batteries
Batteries are mainly classified into two types based on:|Their ability to be recharged|Their colour|Their weight|Their number of terminals
# 2.1 Primary Batteries
Primary batteries are:|Non-rechargeable batteries designed for single use|Rechargeable batteries used many times|Batteries used only in electric vehicles|Batteries with zero internal resistance
Once the chemical energy of a primary battery is consumed:|It cannot be used again through normal charging|It can be recharged easily|Its voltage increases|It becomes a secondary battery
Which is an example of a primary battery?|Alkaline battery|Lead-acid battery|Lithium-ion battery|Nickel-cadmium battery
Applications of primary batteries are:|Remote controls, clocks, toys and portable devices|Electric vehicles and UPS systems|Laptops and mobile phones only|Power stations
# 2.2 Secondary Batteries
Secondary batteries are:|Rechargeable batteries that can be used multiple times|Non-rechargeable batteries for single use|Batteries that cannot store energy|Batteries used only once in clocks
In secondary batteries, chemical reactions:|Can be reversed by supplying electrical energy during charging|Can never be reversed|Produce only heat|Stop after first use
Which is an example of a secondary battery?|Lead-acid battery|Zinc-carbon battery|Alkaline battery|Lithium primary battery
Applications of secondary batteries are:|Electric vehicles, mobile phones, laptops and UPS systems|Remote controls and toys only|Clocks only|Single-use devices
# 3. Battery Symbols
A single cell is represented by:|Two parallel lines of unequal length|A circle with a plus sign only|A zig-zag line|A coil
In a cell symbol, the longer line represents:|The positive terminal (+)|The negative terminal (−)|The ground|The internal resistance
A battery is represented by:|Multiple pairs of long and short parallel lines|A single long line|A circle with an arrow|Two equal parallel lines
A DC voltage source is sometimes represented by:|A circle with positive and negative terminal markings|Two equal lines|A triangle|A zig-zag line
# 4. Important Battery Parameters
Battery parameters describe:|Electrical performance, energy-storage capacity and operating characteristics|Only the colour and size|Only the number of cells|Only the type of chemical used
# 4.1 Nominal Voltage
Nominal voltage is:|The approximate operating voltage specified by the manufacturer for a battery under normal conditions|The maximum voltage during charging|The voltage when the battery is fully discharged|The voltage across the internal resistance
# 4.2 Capacity
Battery capacity is:|The amount of electric charge a battery can deliver under specified conditions before it becomes discharged|The total energy stored in watt-hours|The voltage specified by the manufacturer|The number of charge cycles
The unit of battery capacity is:|Ampere-hour (Ah)|Watt-hour (Wh)|Volt (V)|Ohm (Ω)
Battery capacity is calculated as:|$\text{Capacity} = I \times t$|$\text{Capacity} = V \times I$|$\text{Capacity} = \frac{I}{t}$|$\text{Capacity} = V \times t$
# 4.3 Energy Capacity
Energy capacity represents:|The total electrical energy stored in a battery|The total charge delivered|The remaining charge as a percentage|The number of complete cycles
The unit of energy capacity is:|Watt-hour (Wh)|Ampere-hour (Ah)|Joule per second|Volt (V)
Energy capacity is calculated as:|$\text{Energy} = \text{Voltage} \times \text{Capacity}$|$\text{Energy} = \frac{\text{Voltage}}{\text{Capacity}}$|$\text{Energy} = \text{Current} \times \text{Capacity}$|$\text{Energy} = \text{Capacity} - \text{Voltage}$
# 4.4 Internal Resistance
Internal resistance is:|The resistance present inside a battery that opposes the flow of current|The resistance of the external load|The resistance of connecting wires|The resistance of the ammeter
Internal resistance causes:|An internal voltage drop and power loss during operation|An increase in terminal voltage during discharge|Zero power loss|Infinite current
# 4.5 State of Charge (SOC)
State of Charge indicates:|The remaining charge available in a battery compared with its total capacity|The capacity already used|The energy lost during charging|The number of cycles completed
SOC is generally expressed as:|A percentage|Ampere-hours|Ohms|Volts
SOC is calculated as:|$\text{SOC} = \frac{\text{Remaining Capacity}}{\text{Total Capacity}} \times 100$|$\text{SOC} = \frac{\text{Total Capacity}}{\text{Remaining Capacity}} \times 100$|$\text{SOC} = 100 - \text{Remaining Capacity}$|$\text{SOC} = \text{Voltage} \times \text{Capacity}$
# 4.6 Depth of Discharge (DOD)
Depth of Discharge indicates:|The percentage of battery capacity that has already been used|The remaining charge in a battery|The energy stored in a battery|The internal resistance as a percentage
DOD is calculated as:|$\text{DOD} = 100\% - \text{SOC}$|$\text{DOD} = 100\% + \text{SOC}$|$\text{DOD} = \text{SOC} \times 100$|$\text{DOD} = \frac{\text{SOC}}{100}$
# 4.7 Efficiency
Battery efficiency is the ratio of:|Energy delivered during discharge to energy supplied during charging|Energy supplied during charging to energy delivered|Remaining capacity to total capacity|Voltage to current
# 4.8 Cycle Life
Cycle life is:|The number of complete charge and discharge cycles a battery can undergo before its capacity decreases to a specified level|The time taken to charge a battery fully|The percentage of capacity used|The voltage at the end of discharge
# 5. Battery Modelling
Battery modelling is:|Representing the electrical behaviour of a battery using an equivalent electrical circuit|Manufacturing a battery from cells|Measuring battery voltage with a voltmeter|Recharging a battery
Battery modelling helps analyse:|Battery voltage, current, internal resistance and performance under different operating conditions|Only the colour of the battery|Only the cost of the battery|Only the weight of the battery
# 5.1 Ideal Battery Model
An ideal battery is represented by:|An ideal voltage source that maintains constant terminal voltage regardless of the load current|A voltage source with a large series resistance|A current source in parallel with a resistance|A capacitor
Which is a characteristic of an ideal battery?|Zero internal resistance|Terminal voltage changes with load current|Internal power loss occurs|Large internal resistance
# 5.2 Practical Battery Model
A practical battery is represented by:|An ideal voltage source connected in series with an internal resistance|An ideal voltage source alone|An ideal current source in series with a resistance|An ideal voltage source in parallel with a resistance
The internal resistance in a practical battery:|Represents the opposition inside the battery and causes a voltage drop when current flows|Increases the terminal voltage during discharge|Has no effect on terminal voltage|Is always infinite
The terminal voltage during discharge is:|$V = E - Ir$|$V = E + Ir$|$V = Ir - E$|$V = \frac{E}{Ir}$
The terminal voltage during charging is:|$V = E + Ir$|$V = E - Ir$|$V = \frac{E}{r}$|$V = Ir$
In $V = E - Ir$, E stands for:|EMF of battery|Energy capacity|Efficiency|Discharge current
# 5.3 Comparison Between Ideal and Practical Battery
In an ideal battery, terminal voltage ___, while in a practical battery it ___.|Remains constant; changes with load current|Changes with load current; remains constant|Is zero; is infinite|Increases; decreases to zero
Which statement is true for a practical battery?|Internal power loss occurs|Internal resistance is zero|It is a theoretical model|Terminal voltage remains constant
# Q. State and explain Ohm's Law. Discuss its validity and verify it with a suitable numerical example.
# 1. Statement of Ohm's Law
Ohm's Law states that the current through a conductor is:|Directly proportional to the potential difference across its ends, provided temperature and other physical conditions remain constant|Inversely proportional to the potential difference|Independent of the potential difference|Proportional to the square of the voltage
The mathematical form of Ohm's Law is:|$V = IR$|$V = \frac{I}{R}$|$I = VR$|$R = VI$
# 2. Explanation
According to Ohm's Law, when voltage across a conductor increases:|Current increases proportionally, provided resistance remains constant|Current decreases|Current stays constant|Resistance increases proportionally
For an ohmic conductor, the ratio of voltage to current:|Remains constant|Keeps increasing|Is always zero|Depends on direction of current
# 3. Validity of Ohm's Law
Ohm's Law is valid only when:|Temperature and physical conditions of the conductor remain constant|Temperature keeps increasing|The conductor is non-linear|The current is reversed
For Ohm's Law to apply, the conductor must have:|A linear voltage-current relationship|A non-linear voltage-current relationship|Zero resistance|Changing resistance
Ohm's Law is not applicable to:|Non-linear elements such as diodes and transistors|Metallic resistors at constant temperature|Ideal resistors|Ohmic conductors
# 4. Numerical Example
A 10 Ω resistor is connected to a 20 V supply. The current is:|2 A|200 A|0.5 A|30 A
To find current from voltage and resistance, Ohm's Law is rearranged as:|$I = \frac{V}{R}$|$I = VR$|$I = \frac{R}{V}$|$I = V - R$
# Q. State and explain Kirchhoff's Current Law (KCL) and Kirchhoff's Voltage Law (KVL).
Kirchhoff's Laws are based on the conservation of:|Electric charge and energy|Mass and momentum|Power and resistance|Current and resistance
# 1. Kirchhoff's Current Law (KCL)
KCL states that:|The algebraic sum of currents entering and leaving a junction is zero|The algebraic sum of voltages around a closed loop is zero|Current is the same everywhere in a circuit|Voltage divides in proportion to resistance
According to KCL, at a junction:|Total current entering equals total current leaving|Total current entering is greater than current leaving|Total voltage rise equals total voltage drop|Current is always zero
The mathematical form of KCL is:|$\sum I = 0$|$\sum V = 0$|$V = IR$|$\sum R = 0$
If $I_1$ and $I_2$ enter a junction and $I_3$ leaves it, then:|$I_1 + I_2 = I_3$|$I_1 - I_2 = I_3$|$I_1 + I_2 + I_3 = 0$ only if all leave|$I_3 = I_1 \times I_2$
# Formal Treatment
KCL follows from the fact that electric charge:|Cannot be created or destroyed at a junction|Is always created at a junction|Is destroyed in resistors|Is stored at every junction
# Applications of KCL
KCL is used in:|Nodal analysis|Mesh analysis only|Battery charging only|Transformer design only
KCL is especially useful to analyse:|Parallel circuits and unknown currents|Only series circuits|Only magnetic circuits|Only AC power
# 2. Kirchhoff's Voltage Law (KVL)
KVL states that:|The algebraic sum of all voltages around any closed loop is zero|The algebraic sum of currents at a junction is zero|Voltage is the same in all branches|Current divides inversely with resistance
According to KVL, in a closed loop:|Total voltage rises equal total voltage drops|Total current in equals total current out|Voltage rises are always greater|Voltage drops are always zero
The mathematical form of KVL is:|$\sum V = 0$|$\sum I = 0$|$I = \frac{V}{R}$|$\sum P = 0$
In a loop with source V and drops $V_1$, $V_2$:|$V = V_1 + V_2$|$V = V_1 - V_2$|$V = V_1 \times V_2$|$V_1 = V + V_2$
# Formal Treatment
KVL follows from the law of conservation of:|Energy|Charge|Mass|Momentum
As a charge moves around a closed loop:|Energy gained from voltage sources equals energy lost across circuit elements|Energy is created in resistors|Charge is destroyed|Current becomes zero
# Applications of KVL
KVL is used in:|Mesh analysis|Nodal analysis only|Current divider only|Battery symbols
KVL is especially useful to analyse:|Series circuits and unknown voltages|Only parallel circuits|Only junction currents|Only transformers
# 3. Difference Between KCL and KVL
KCL is applied at ___, while KVL is applied around ___.|A junction or node; a closed loop|A closed loop; a junction|A resistor; a battery|A branch; a path
KCL deals with ___, while KVL deals with ___.|Electric current; voltage|Voltage; electric current|Power; energy|Resistance; charge
# Q. Explain Voltage Divider Rule and Current Divider Rule with mathematical expressions and applications.
VDR and CDR are used to find:|Voltage across individual resistors and current in parallel branches|Only the total power|Only the battery capacity|Only the resonant frequency
# 1. Voltage Divider Rule (VDR)
VDR states that in a series circuit:|Total applied voltage is divided among resistors in proportion to their resistance values|Total current is divided inversely with resistance|Voltage is the same across all resistors|Current is zero
In a series circuit:|The same current flows through all resistors, while voltage divides|The same voltage appears across all resistors|Current divides among resistors|No voltage drop occurs
Total resistance of resistors in series is:|$R_T = R_1 + R_2 + R_3$|$\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2}$|$R_T = R_1 R_2 R_3$|$R_T = \frac{R_1 + R_2}{2}$
The voltage across any resistor $R_n$ in series is:|$V_n = V\frac{R_n}{R_T}$|$V_n = V\frac{R_T}{R_n}$|$V_n = I\frac{R_n}{R_T}$|$V_n = \frac{V}{R_n R_T}$
For two resistors, the voltage across $R_1$ is:|$V_1 = V\frac{R_1}{R_1 + R_2}$|$V_1 = V\frac{R_2}{R_1 + R_2}$|$V_1 = V\frac{R_1 + R_2}{R_1}$|$V_1 = \frac{V}{R_1}$
# Applications of Voltage Divider Rule
VDR is used:|To obtain a required voltage from a higher supply voltage|To calculate current in parallel branches|To find resonant frequency|To find battery capacity
VDR is also used in:|Sensor, measurement, biasing and voltage reference circuits|Only power factor correction|Only three-phase circuits|Only rectifiers
# 2. Current Divider Rule (CDR)
CDR states that in a parallel circuit:|Total current is divided among branches inversely proportional to their resistance|Total voltage divides in proportion to resistance|Current is the same in all branches|Voltage is zero
In a parallel circuit:|Voltage across each branch remains the same, while current divides|Current is the same in each branch|Voltage divides among branches|No current flows
For two parallel resistors, the current through $R_1$ is:|$I_1 = I\frac{R_2}{R_1 + R_2}$|$I_1 = I\frac{R_1}{R_1 + R_2}$|$I_1 = V\frac{R_2}{R_1 + R_2}$|$I_1 = \frac{I}{R_1}$
For two parallel resistors, the current through $R_2$ is:|$I_2 = I\frac{R_1}{R_1 + R_2}$|$I_2 = I\frac{R_2}{R_1 + R_2}$|$I_2 = I\frac{R_1 + R_2}{R_2}$|$I_2 = I R_2$
For multiple parallel resistors, the current through branch $R_n$ is:|$I_n = I\frac{1/R_n}{\sum(1/R)}$|$I_n = I\frac{R_n}{\sum R}$|$I_n = V\frac{R_n}{R_T}$|$I_n = \frac{I}{\sum R}$
# Applications of Current Divider Rule
CDR is used to:|Calculate current in parallel branches|Obtain a lower voltage from a supply|Find battery efficiency|Calculate power factor
# 3. Difference Between Voltage Divider and Current Divider
In VDR voltage is ___ proportional to resistance; in CDR current is ___ proportional to resistance.|Directly; inversely|Inversely; directly|Directly; directly|Inversely; inversely
VDR is applied to ___ circuits, CDR to ___ circuits.|Series; parallel|Parallel; series|Open; closed|Magnetic; electric
# Star-Delta (Y-Δ) and Delta-Star (Δ-Y) Transformation
# 1. Introduction
Star-Delta and Delta-Star transformations are used when:|A circuit cannot be simplified directly using series and parallel combinations|A circuit has only one resistor|A circuit is open|Only AC sources are present
These transformations convert one three-terminal network into another:|Without changing the electrical behaviour at its external terminals|While doubling the total resistance|While removing all resistors|While changing the terminal voltages
The two types of transformation are:|Star to Delta (Y-Δ) and Delta to Star (Δ-Y)|Series to parallel and parallel to series|Primary and secondary|AC to DC and DC to AC
# 2. Star Connection (Y-Connection)
A Star connection is a network in which:|Three resistors are connected to a common central point|Three resistors form a closed triangular loop|Resistors are all in series|Resistors are all in parallel
In a star network, R₁ is connected between:|Terminal A and central point|Terminals A and B|Terminals B and C|Terminal C and ground
The main characteristic of a star connection is:|All three resistors share one common central junction|There is no central junction|It has four terminals|It forms a closed loop
# 3. Delta Connection (Δ-Connection)
A Delta connection is a network in which:|Three resistors are connected end-to-end to form a closed triangular loop|Three resistors meet at a common central point|Two resistors are in series|Four resistors form a bridge
In a delta network, RAB is connected between:|Terminals A and B|Terminal A and central point|Terminals B and C|Terminals C and A
The main characteristic of a delta connection is:|It forms a closed triangular network without a common central junction|It has one common central junction|It has only two terminals|Its resistors are in parallel
# 4. Star to Delta (Y-Δ) Transformation
In Star to Delta conversion, each delta resistance equals:|Sum of pairwise products of the three star resistances divided by the opposite star resistance|Product of two adjacent resistances divided by the sum of all three|Sum of all three star resistances|Average of the star resistances
The formula for $R_{AB}$ in Star to Delta conversion is:|$R_{AB}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_3}$|$R_{AB}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_1}$|$R_{AB}=\frac{R_1 R_2}{R_1+R_2+R_3}$|$R_{AB}=R_1+R_2$
The formula for $R_{BC}$ in Star to Delta conversion is:|$R_{BC}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_1}$|$R_{BC}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_3}$|$R_{BC}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_2}$|$R_{BC}=R_2 R_3$
The formula for $R_{CA}$ in Star to Delta conversion is:|$R_{CA}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_2}$|$R_{CA}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_1}$|$R_{CA}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_3}$|$R_{CA}=R_1 + R_3$
# 5. Delta to Star (Δ-Y) Transformation
In Delta to Star conversion, each star resistance equals:|Product of the two delta resistances connected to that terminal divided by the sum of all three|Sum of pairwise products divided by the opposite resistance|Sum of the two adjacent resistances|Product of all three resistances
The formula for $R_1$ (terminal A) in Delta to Star conversion is:|$R_1=\frac{R_{AB}\times R_{CA}}{R_{AB}+R_{BC}+R_{CA}}$|$R_1=\frac{R_{AB}\times R_{BC}}{R_{AB}+R_{BC}+R_{CA}}$|$R_1=\frac{R_{BC}\times R_{CA}}{R_{AB}+R_{BC}+R_{CA}}$|$R_1=R_{AB}+R_{CA}$
The formula for $R_2$ (terminal B) in Delta to Star conversion is:|$R_2=\frac{R_{AB}\times R_{BC}}{R_{AB}+R_{BC}+R_{CA}}$|$R_2=\frac{R_{AB}\times R_{CA}}{R_{AB}+R_{BC}+R_{CA}}$|$R_2=\frac{R_{BC}\times R_{CA}}{R_{AB}+R_{BC}+R_{CA}}$|$R_2=R_{AB}R_{BC}$
The formula for $R_3$ (terminal C) in Delta to Star conversion is:|$R_3=\frac{R_{BC}\times R_{CA}}{R_{AB}+R_{BC}+R_{CA}}$|$R_3=\frac{R_{AB}\times R_{BC}}{R_{AB}+R_{BC}+R_{CA}}$|$R_3=\frac{R_{AB}\times R_{CA}}{R_{AB}+R_{BC}+R_{CA}}$|$R_3=R_{BC}+R_{CA}$
# 6. Applications of Star-Delta and Delta-Star Transformations
Star-Delta transformation is used to:|Simplify complex electrical networks and find equivalent resistance|Convert AC into DC|Charge batteries|Measure power directly
Star-Delta transformation is also used in the analysis of:|Three-phase electrical circuits|Battery symbols|Ohm's law validity|Photodiodes
# 7. Important Difference
Which statement is true?|Star has one common central junction; delta has none|Delta has one common central junction; star has none|Both have a common central junction|Star has four terminals and delta has three
Star and delta connections both contain:|Three outer terminals|Four outer terminals|Two outer terminals|No terminals
`;
