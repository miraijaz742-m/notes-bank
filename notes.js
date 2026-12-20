// Notes copied from Notion, line by line, in the same order and wording.
// Codes: h1/h2/h3 heading · p text · li list item · eq equation · c lead-in (shown, not asked)
// th table header · tr table row (cells split by " | ")
window.CHAPTERS = [
{id:"fundamentals", t:"Fundamentals and basic circuit analysis", s:String.raw`
h1|Chapter 1: Fundamentals and Basic Circuit Analysis
h2|1. Electrical Quantities
p|Electrical quantities are the physical properties used to describe the behaviour of an electrical circuit.
p|They help us understand how electric charge flows, how energy is transferred and how electrical components behave.
h3|1.1 Electric Charge (Q)
p|Electric charge is a fundamental property of matter responsible for electrical effects.
p|It is carried by particles such as electrons and protons.
li|Symbol: Q
li|SI Unit: Coulomb (C)
eq|Q = It
h3|1.2 Electric Current (I)
p|Electric current is the rate of flow of electric charge through a conductor.
p|It indicates how much charge passes through a given cross-section per unit time.
li|Symbol: I
li|SI Unit: Ampere (A)
eq|I = \frac{Q}{t}
h3|1.3 Voltage (V)
p|Voltage is the electrical potential difference between two points in a circuit.
p|It represents the amount of energy required to move a unit charge between those points.
li|Symbol: V
li|SI Unit: Volt (V)
eq|V = \frac{W}{Q}
h3|1.4 Electric Potential
p|Electric potential at a point is the work done per unit positive charge in bringing it from a reference point to that location.
li|Symbol: V
li|SI Unit: Volt (V)
h3|1.5 Resistance (R)
p|Resistance is the property of an electrical component that opposes the flow of electric current.
p|It causes electrical energy to be converted into heat.
li|Symbol: R
li|SI Unit: Ohm (Ω)
eq|R = \frac{V}{I}
h3|1.6 Conductance (G)
p|Conductance is the ability of a material or component to allow electric current to flow.
p|It is the reciprocal of resistance.
li|Symbol: G
li|SI Unit: Siemens (S)
eq|G = \frac{1}{R}
h3|1.7 Electrical Power (P)
p|Electrical power is the rate at which electrical energy is consumed or converted into another form of energy in a circuit.
li|Symbol: P
li|SI Unit: Watt (W)
eq|P = VI
c|Other forms:
eq|P = I^2R = \frac{V^2}{R}
h3|1.8 Electrical Energy (E)
p|Electrical energy is the total amount of electrical work done or energy consumed by an electrical device over a period of time.
li|Symbol: E
li|SI Unit: Joule (J)
eq|E = Pt
eq|E = VIt
h3|1.9 Inductance (L)
p|Inductance is the property of an electrical component that opposes changes in electric current by producing an induced EMF.
p|An inductor stores energy in its magnetic field.
li|Symbol: L
li|SI Unit: Henry (H)
eq|V = L\frac{di}{dt}
h3|1.10 Capacitance (C)
p|Capacitance is the ability of a capacitor to store electric charge and electrical energy in an electric field.
li|Symbol: C
li|SI Unit: Farad (F)
eq|C = \frac{Q}{V}
h3|1.11 Reactance (X)
p|Reactance is the opposition offered by inductors and capacitors to the flow of alternating current.
p|Unlike resistance, it is associated with energy storage and release.
li|Symbol: X
li|SI Unit: Ohm (Ω)
c|Inductive Reactance:
eq|X_L = 2\pi fL
c|Capacitive Reactance:
eq|X_C = \frac{1}{2\pi fC}
h3|1.12 Impedance (Z)
p|Impedance is the total opposition offered by an AC circuit to the flow of alternating current.
p|It consists of resistance and reactance.
li|Symbol: Z
li|SI Unit: Ohm (Ω)
eq|Z = \sqrt{R^2 + X^2}
h2|2. Basic Circuit Terminologies
p|An electrical circuit consists of interconnected electrical components through which current flows.
p|To understand circuit structure and analysis, certain basic terms are used.
h3|2.1 Branch
p|A branch is a part of an electrical circuit containing one or more components connected between two nodes.
p|The same current flows through all components in a series branch.
h3|2.2 Node
p|A node is a point in an electrical circuit where two or more circuit elements are connected.
p|All points belonging to the same node have the same electrical potential.
h3|2.3 Junction
p|A junction is a point where three or more branches meet and current can divide or combine.
h3|2.4 Path
p|A path is a continuous route through a circuit that connects two points without breaking the electrical connection.
h3|2.5 Loop
p|A loop is any closed path in an electrical circuit that starts and ends at the same point.
h3|2.6 Linear and Non-Linear Elements
p|Linear Elements: Linear elements are electrical components whose voltage-current relationship follows a linear relationship.
p|Their parameters remain constant under given operating conditions.
p|Examples: Ideal resistor, inductor and capacitor.
p|Non-Linear Elements: Non-linear elements are components whose voltage-current relationship does not follow a straight-line relationship.
p|Their resistance or characteristics change with voltage or current.
p|Examples: Diode and transistor.
h3|2.7 Bilateral and Unilateral Elements
p|Bilateral Elements: Bilateral elements are components that behave in the same way when the direction of current or voltage is reversed.
p|Examples: Resistor, inductor and capacitor.
p|Unilateral Elements: Unilateral elements are components whose behaviour changes when the direction of current or voltage is reversed.
p|Examples: Diode and transistor.
h2|3. Electrical Components
p|Electrical components are the basic building blocks of an electrical circuit.
p|They are used to control current, store energy, measure electrical quantities and supply electrical power.
h3|3.1 Resistor
p|A resistor is a passive electrical component that opposes the flow of electric current and converts electrical energy into heat.
p|Function: It controls current and produces voltage drops in a circuit.
eq|V = IR
h3|3.2 Capacitor
p|A capacitor is a passive electrical component that stores electrical energy in an electric field between two conducting plates separated by an insulating material called a dielectric.
p|Function: It stores charge, filters signals and blocks steady-state DC while allowing AC to pass depending on frequency.
eq|C = \frac{Q}{V}
h3|3.3 Inductor
p|An inductor is a passive electrical component that stores energy in a magnetic field when electric current flows through it.
p|It opposes changes in current.
p|Function: It is used in filters, transformers and energy-storage circuits.
eq|V = L\frac{di}{dt}
h3|3.4 Electrical Meters
p|Electrical meters are measuring instruments used to measure different electrical quantities in a circuit.
th|Meter | Function | Connection
tr|Ammeter | Measures current | Series
tr|Voltmeter | Measures voltage | Parallel
tr|Ohmmeter | Measures resistance | Across component, with power off
tr|Wattmeter | Measures electrical power | Current coil in series, voltage coil in parallel
h3|3.5 Transformer
p|A transformer is a static electrical device that transfers electrical energy from one AC circuit to another through electromagnetic induction.
p|It is used to increase or decrease AC voltage.
c|Types:
li|Step-up transformer: Increases voltage.
li|Step-down transformer: Decreases voltage.
c|For an ideal transformer:
eq|\frac{V_1}{V_2} = \frac{N_1}{N_2}
p|Where N₁ and N₂ are the primary and secondary turns.
h2|4. Voltage and Current Sources
p|A source is an electrical element that supplies electrical energy to a circuit.
p|Sources are mainly classified into voltage sources and current sources.
h3|4.1 Voltage Source
p|A voltage source is an electrical device that maintains a specified voltage across its terminals and supplies current to the connected circuit.
p|Ideal Voltage Source: An ideal voltage source supplies constant voltage even when the current drawn from it changes.
p|Its internal resistance is zero.
p|Practical Voltage Source: A practical voltage source has a small internal resistance connected in series with an ideal voltage source.
p|Its terminal voltage decreases when load current increases.
h3|4.2 Current Source
p|A current source is an electrical device that supplies a specified current to a circuit, regardless of the voltage across its terminals.
p|Ideal Current Source: An ideal current source supplies constant current regardless of the voltage across its terminals.
p|Its internal resistance is infinite.
p|Practical Current Source: A practical current source has a large but finite internal resistance connected in parallel with an ideal current source.
h2|5. Independent and Dependent Sources
p|Based on how their output is determined, electrical sources are classified into independent and dependent sources.
h3|5.1 Independent Sources
p|An independent source supplies a specified voltage or current that does not depend on any other voltage or current in the circuit.
p|Examples: Battery, ideal DC voltage source and ideal current source.
h3|5.2 Dependent Sources (Controlled Sources)
p|A dependent source is an electrical source whose output voltage or current depends on another voltage or current present elsewhere in the circuit.
p|They are commonly used to represent active electronic devices such as transistors.
c|Four Types of Dependent Sources:
li|Voltage-Controlled Voltage Source (VCVS)
li|Voltage-Controlled Current Source (VCCS)
li|Current-Controlled Voltage Source (CCVS)
li|Current-Controlled Current Source (CCCS)
h2|Quick Revision: Important Formulas
th|Electrical Quantity | Formula
tr|Charge | $Q = It$
tr|Current | $I = Q/t$
tr|Voltage | $V = W/Q$
tr|Resistance | $R = V/I$
tr|Conductance | $G = 1/R$
tr|Power | $P = VI$
tr|Energy | $E = Pt$
tr|Capacitance | $C = Q/V$
tr|Inductive reactance | $X_L = 2\pi fL$
tr|Capacitive reactance | $X_C = 1/(2\pi fC)$
tr|Impedance | $Z = \sqrt{R^2 + X^2}$
h1|Batteries: Types, Symbols, Parameters and Modelling
h2|1. Introduction to Batteries
p|A battery is an electrochemical device that converts chemical energy into electrical energy through chemical reactions.
p|It supplies electrical power to a circuit and is commonly used in portable devices, vehicles and backup power systems.
p|A battery consists of one or more electrochemical cells connected together to provide the required voltage and current.
h2|2. Types of Batteries
p|Batteries are mainly classified into two types based on their ability to be recharged.
h3|2.1 Primary Batteries
p|Primary batteries are non-rechargeable batteries designed for single use.
p|Once their chemical energy is consumed, they cannot be used again through normal charging.
c|Examples:
li|Zinc-carbon battery
li|Alkaline battery
li|Lithium primary battery
p|Applications: Remote controls, clocks, toys and portable devices.
h3|2.2 Secondary Batteries
p|Secondary batteries are rechargeable batteries that can be used multiple times.
p|Their chemical reactions can be reversed by supplying electrical energy during charging.
c|Examples:
li|Lead-acid battery
li|Lithium-ion battery
li|Nickel-cadmium battery
li|Nickel-metal hydride battery
p|Applications: Electric vehicles, mobile phones, laptops and UPS systems.
h2|3. Battery Symbols
p|Batteries are represented in electrical circuit diagrams using standard circuit symbols.
li|Single cell: Represented by two parallel lines of unequal length.
li|The longer line represents the positive terminal (+), while the shorter line represents the negative terminal (−).
li|Battery: Represented by multiple pairs of long and short parallel lines.
li|DC voltage source: Represented by a circle with positive and negative terminal markings in some circuit diagrams.
h2|4. Important Battery Parameters
p|Battery parameters describe its electrical performance, energy-storage capacity and operating characteristics.
h3|4.1 Nominal Voltage
p|Nominal voltage is the approximate operating voltage specified by the manufacturer for a battery under normal conditions.
p|Unit: Volt (V)
h3|4.2 Capacity
p|Battery capacity is the amount of electric charge a battery can deliver under specified conditions before it becomes discharged.
p|Unit: Ampere-hour (Ah)
eq|\text{Capacity} = I \times t
h3|4.3 Energy Capacity
p|Energy capacity represents the total electrical energy stored in a battery.
p|Unit: Watt-hour (Wh)
eq|\text{Energy} = \text{Voltage} \times \text{Capacity}
h3|4.4 Internal Resistance
p|Internal resistance is the resistance present inside a battery that opposes the flow of current.
p|It causes an internal voltage drop and power loss during operation.
p|Unit: Ohm (Ω)
h3|4.5 State of Charge (SOC)
p|State of Charge indicates the remaining charge available in a battery compared with its total capacity.
p|It is generally expressed as a percentage.
eq|\text{SOC} = \frac{\text{Remaining Capacity}}{\text{Total Capacity}} \times 100
h3|4.6 Depth of Discharge (DOD)
p|Depth of Discharge indicates the percentage of battery capacity that has already been used.
eq|\text{DOD} = 100\% - \text{SOC}
h3|4.7 Efficiency
p|Battery efficiency is the ratio of energy delivered by the battery during discharge to the energy supplied during charging.
eq|\eta = \frac{\text{Energy Output}}{\text{Energy Input}} \times 100
h3|4.8 Cycle Life
p|Cycle life is the number of complete charge and discharge cycles a battery can undergo before its capacity decreases to a specified level.
h2|5. Battery Modelling
p|Battery modelling is the process of representing the electrical behaviour of a battery using an equivalent electrical circuit.
p|It helps analyse battery voltage, current, internal resistance and performance under different operating conditions.
h3|5.1 Ideal Battery Model
p|An ideal battery is represented by an ideal voltage source that maintains constant terminal voltage regardless of the load current.
c|Characteristics:
li|Constant output voltage
li|Zero internal resistance
li|No internal power loss
h3|5.2 Practical Battery Model
p|A practical battery is represented by an ideal voltage source connected in series with an internal resistance.
p|The internal resistance represents the opposition inside the battery and causes a voltage drop when current flows.
c|Terminal Voltage During Discharge:
eq|V = E - Ir
c|Where:
li|(V) = Terminal voltage
li|(E) = EMF of battery
li|(I) = Discharge current
li|(r) = Internal resistance
c|Terminal Voltage During Charging:
eq|V = E + Ir
h3|5.3 Comparison Between Ideal and Practical Battery
th|Ideal Battery | Practical Battery
tr|Internal resistance is zero. | Internal resistance is present.
tr|Terminal voltage remains constant. | Terminal voltage changes with load current.
tr|No internal power loss. | Internal power loss occurs.
tr|Theoretical model. | Represents real battery behaviour more closely.
h2|Quick Revision: Important Formulas
th|Parameter | Formula
tr|Battery capacity | $Ah = I \times t$
tr|Energy capacity | $Wh = V \times Ah$
tr|State of Charge | $SOC = \frac{\text{Remaining Capacity}}{\text{Total Capacity}} \times 100$
tr|Depth of Discharge | $DOD = 100 - SOC$
tr|Efficiency | $\eta = \frac{E_{out}}{E_{in}} \times 100$
tr|Discharge voltage | $V = E - Ir$
tr|Charging voltage | $V = E + Ir$
h1|Q. State and explain Ohm's Law. Discuss its validity and verify it with a suitable numerical example.
h2|1. Statement of Ohm's Law
p|Ohm's Law states that the current flowing through a conductor is directly proportional to the potential difference across its ends, provided the temperature and other physical conditions remain constant.
eq|V \propto I
eq|V=IR
c|Where:
li|V = Potential difference (Volt)
li|I = Electric current (Ampere)
li|R = Resistance (Ohm)
h2|2. Explanation
p|According to Ohm's Law, when the voltage across a conductor increases, the current flowing through it also increases proportionally, provided its resistance remains constant.
c|The relationship can be expressed as:
eq|R=\frac{V}{I}
p|Thus, the ratio of voltage to current remains constant for an ohmic conductor.
h2|3. Validity of Ohm's Law
c|Ohm's Law is valid under the following conditions:
li|Temperature of the conductor must remain constant.
li|Physical conditions of the conductor should not change.
li|The conductor must have a linear voltage-current relationship.
li|Its resistance must remain constant.
p|Ohm's Law is not applicable to non-linear elements such as diodes and transistors, whose voltage-current relationship is not linear.
h2|4. Numerical Example
p|Question: A resistor of resistance 10 Ω is connected to a voltage supply of 20 V. Calculate the current flowing through the resistor.
c|Given:
eq|R=10\,\Omega,\quad V=20\,V
c|According to Ohm's Law, rearranging,
eq|I=\frac{V}{R}
c|Substituting the given values:
eq|I=\frac{20}{10}
eq|I=2\,A
p|Result: The current flowing through the resistor is 2 Ampere.
h1|Q. State and explain Kirchhoff's Current Law (KCL) and Kirchhoff's Voltage Law (KVL).
p|Kirchhoff's Laws are the fundamental laws used for analysing electrical circuits.
p|They are based on the conservation of electric charge and conservation of energy.
h2|1. Kirchhoff's Current Law (KCL)
p|Statement: Kirchhoff's Current Law states that the algebraic sum of currents entering and leaving a junction in an electrical circuit is zero.
p|In other words, the total current entering a junction is equal to the total current leaving that junction.
c|Mathematical Representation
eq|\sum I=0
c|Or,
eq|\text{Total Incoming Current}=\text{Total Outgoing Current}
c|For example, if currents ($I_1$) and ($I_2$) enter a junction and current ($I_3$) leaves it:
eq|I_1+I_2=I_3
h3|Formal Treatment
p|According to the law of conservation of electric charge, electric charge cannot be created or destroyed at a junction.
p|Therefore, the total current entering a junction must equal the total current leaving it.
h3|Applications of KCL
li|Used to calculate unknown currents in electrical circuits.
li|Used in nodal analysis.
li|Used to analyse parallel circuits.
li|Used in complex electrical network analysis.
h2|2. Kirchhoff's Voltage Law (KVL)
p|Statement: Kirchhoff's Voltage Law states that the algebraic sum of all voltages around any closed loop in an electrical circuit is zero.
p|In other words, the total voltage rises in a closed loop are equal to the total voltage drops.
c|Mathematical Representation
eq|\sum V=0
c|Or,
eq|\text{Total Voltage Rise}=\text{Total Voltage Drop}
c|For example, in a closed loop containing a voltage source ($V$) and two resistors with voltage drops ($V_1$) and ($V_2$):
eq|V-V_1-V_2=0
c|Therefore,
eq|V=V_1+V_2
h3|Formal Treatment
p|According to the law of conservation of energy, energy cannot be created or destroyed.
p|As a charge moves around a closed loop, the total energy gained from voltage sources is equal to the total energy lost across circuit elements.
h3|Applications of KVL
li|Used to calculate unknown voltages in electrical circuits.
li|Used in mesh analysis.
li|Used to analyse series circuits.
li|Used in the analysis of complex electrical networks.
h2|3. Difference Between KCL and KVL
th|KCL | KVL
tr|Based on conservation of electric charge. | Based on conservation of energy.
tr|Applied at a junction or node. | Applied around a closed loop.
tr|Deals with electric current. | Deals with voltage.
tr|Incoming current equals outgoing current. | Voltage rises equal voltage drops.
tr|Used in nodal analysis. | Used in mesh analysis.
h1|Q. Explain Voltage Divider Rule and Current Divider Rule with mathematical expressions and applications.
p|Voltage Divider Rule and Current Divider Rule are basic circuit analysis techniques used to determine the voltage across individual resistors and the current flowing through parallel branches.
h2|1. Voltage Divider Rule (VDR)
p|Definition: Voltage Divider Rule states that in a series circuit, the total applied voltage is divided among the resistors in proportion to their respective resistance values.
p|In a series circuit, the same current flows through all resistors, while the voltage is divided across each resistor.
c|For a series circuit containing resistors ($R_1, R_2, R_3$) connected to a supply voltage ($V$):
eq|R_T = R_1 + R_2 + R_3
c|The voltage across any resistor ($R_n$) is:
eq|V_n = V\frac{R_n}{R_T}
c|For two resistors:
eq|V_1 = V\frac{R_1}{R_1 + R_2}
eq|V_2 = V\frac{R_2}{R_1 + R_2}
h3|Applications of Voltage Divider Rule
li|Used to obtain a required voltage from a higher supply voltage.
li|Used in sensor and measurement circuits.
li|Used in biasing electronic circuits.
li|Used in voltage reference circuits.
h2|2. Current Divider Rule (CDR)
p|Definition: Current Divider Rule states that in a parallel circuit, the total current is divided among the branches inversely proportional to their respective resistance values.
p|In a parallel circuit, the voltage across each branch remains the same, while the current divides among the branches.
c|For a parallel circuit containing resistors ($R_1$) and ($R_2$), with total current ($I$), the current through ($R_1$) is:
eq|I_1 = I\frac{R_2}{R_1 + R_2}
c|The current through ($R_2$) is:
eq|I_2 = I\frac{R_1}{R_1 + R_2}
c|For multiple parallel resistors, the current through any branch ($R_n$) is:
eq|I_n = I\frac{1/R_n}{\sum(1/R)}
h3|Applications of Current Divider Rule
li|Used to calculate current in parallel branches.
li|Used in parallel resistor networks.
li|Used in current distribution circuits.
li|Used in electrical network analysis.
h2|3. Difference Between Voltage Divider and Current Divider
th|Voltage Divider Rule | Current Divider Rule
tr|Applied to series circuits. | Applied to parallel circuits.
tr|Voltage is divided among resistors. | Current is divided among branches.
tr|Same current flows through all resistors. | Same voltage exists across all branches.
tr|Voltage is directly proportional to resistance. | Current is inversely proportional to resistance.
h1|Star-Delta (Y-Δ) and Delta-Star (Δ-Y) Transformation
h2|1. Introduction
p|In electrical circuit analysis, resistors can be connected in different combinations.
p|Sometimes, a circuit cannot be simplified directly using series and parallel resistor combinations.
p|To solve such complex circuits, Star-Delta and Delta-Star transformations are used.
p|These transformations convert one type of three-terminal resistor network into another equivalent network without changing the electrical behaviour at its external terminals.
c|There are two types of transformations:
li|Star to Delta (Y-Δ) Transformation.
li|Delta to Star (Δ-Y) Transformation.
h2|2. Star Connection (Y-Connection)
p|A Star connection is a three-terminal network in which three resistors are connected to a common central point.
p|The three outer ends act as the terminals of the network.
c|The resistors are generally represented as:
li|R₁: Between terminal A and central point.
li|R₂: Between terminal B and central point.
li|R₃: Between terminal C and central point.
p|Main characteristic: All three resistors share one common central junction.
h2|3. Delta Connection (Δ-Connection)
p|A Delta connection is a three-terminal network in which three resistors are connected end-to-end to form a closed triangular loop.
c|The resistors are generally represented as:
li|RAB: Between terminals A and B.
li|RBC: Between terminals B and C.
li|RCA: Between terminals C and A.
p|Main characteristic: The three resistors form a closed triangular network without a common central junction.
h2|4. Star to Delta (Y-Δ) Transformation
p|Star to Delta transformation is the process of converting a Star-connected resistor network into an equivalent Delta-connected network.
p|In this transformation, each Delta resistance is calculated by taking the sum of the pairwise products of all three Star resistances and dividing it by the opposite Star resistance.
c|Let the Star resistances be R₁, R₂ and R₃. Between A and B:
eq|R_{AB}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_3}
c|Between B and C:
eq|R_{BC}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_1}
c|Between C and A:
eq|R_{CA}=\frac{R_1R_2+R_2R_3+R_3R_1}{R_2}
h2|5. Delta to Star (Δ-Y) Transformation
p|Delta to Star transformation is the process of converting a Delta-connected resistor network into an equivalent Star-connected network.
p|In this transformation, each Star resistance is calculated by multiplying the two Delta resistances connected to that terminal and dividing by the sum of all three Delta resistances.
c|Let the Delta resistances be RAB, RBC and RCA. At terminal A:
eq|R_1=\frac{R_{AB}\times R_{CA}}{R_{AB}+R_{BC}+R_{CA}}
c|At terminal B:
eq|R_2=\frac{R_{AB}\times R_{BC}}{R_{AB}+R_{BC}+R_{CA}}
c|At terminal C:
eq|R_3=\frac{R_{BC}\times R_{CA}}{R_{AB}+R_{BC}+R_{CA}}
h2|6. Applications of Star-Delta and Delta-Star Transformations
li|Used to simplify complex electrical networks.
li|Used when resistors cannot be reduced directly by series and parallel combinations.
li|Used to calculate equivalent resistance between circuit terminals.
li|Used in electrical network analysis.
li|Used in the analysis of three-phase electrical circuits.
h2|7. Important Difference
th|Star Connection (Y) | Delta Connection (Δ)
tr|Three resistors meet at a common central point. | Three resistors form a closed triangular loop.
tr|Has one common central junction. | Has no common central junction.
tr|Contains three outer terminals. | Contains three outer terminals.
`},
{id:"systematic", t:"Systematic circuit analysis and network theorems", s:String.raw`
h1|Nodal Analysis
p|Nodal analysis, also known as the node voltage method, is a systematic method for determining unknown voltages at nodes in an electrical circuit.
h3|Principle: Kirchhoff’s Current Law
p|Kirchhoff’s Current Law (KCL) states that the total current entering a node equals the total current leaving it.
c|Using a consistent sign convention, the algebraic sum of currents at a node is:
eq|\sum I = 0
h3|Procedure
li|Select a reference node (ground) and assign it a voltage of zero.
li|Assign unknown voltages to the remaining nodes.
li|Apply KCL at each non-reference node.
li|Use Ohm’s law to express currents through resistors in terms of voltage differences: $I = \frac{V}{R}$.
li|Form and solve the simultaneous equations to find the unknown node voltages.
h3|Advantages
li|Simplifies the analysis of complex electrical circuits.
li|Helps determine unknown node voltages.
li|Reduces the number of equations in many circuits.
li|Is useful for analysing electrical networks.
h1|Mesh Analysis
p|Mesh analysis is a systematic method for determining unknown currents in the loops of a planar electrical circuit.
p|A mesh is a closed loop that contains no other loops within it.
h3|Principle: Kirchhoff’s Voltage Law
c|Kirchhoff’s Voltage Law (KVL) states that the algebraic sum of all voltages around a closed loop is zero:
eq|\sum V = 0
h3|Procedure
li|Assign a separate mesh current to each mesh, usually in the clockwise direction.
li|Apply KVL to each mesh to form equations.
li|Use Ohm’s law to calculate voltage drops across resistors: $V = IR$.
li|For a resistor shared by two meshes, when the mesh currents flow through it in opposite directions, the voltage drop in the direction of $I_1$ is $V = R(I_1 - I_2)$.
li|Form and solve the simultaneous equations to determine the unknown mesh currents.
h3|Advantages
li|Simplifies the analysis of complex electrical circuits.
li|Helps determine unknown loop currents.
li|Reduces the number of equations in many circuits.
li|Is useful for analysing electrical networks.
h1|Thevenin’s Theorem
p|Thevenin’s theorem states that any linear bilateral two-terminal electrical network can be replaced by an equivalent voltage source connected in series with an equivalent resistance.
li|Thevenin voltage ($V_{th}$): the equivalent voltage.
li|Thevenin resistance ($R_{th}$): the equivalent resistance.
p|The theorem simplifies complex circuits and makes load current calculations easier.
c|Load Current
eq|I_L = \frac{V_{th}}{R_{th} + R_L}
h1|Norton’s Theorem
p|Norton’s theorem states that any linear bilateral two-terminal electrical network can be replaced by an equivalent current source connected in parallel with an equivalent resistance.
li|Norton current ($I_N$): the equivalent current.
li|Norton resistance ($R_N$): the equivalent resistance.
c|Load Current
eq|I_L = I_N \frac{R_N}{R_N + R_L}
h3|Remember
li|Thevenin: voltage source in series with resistance.
li|Norton: current source in parallel with resistance.
h1|Maximum Power Transfer Theorem
p|The maximum power transfer theorem states that a load receives maximum power from a network when the load resistance equals the internal (Thevenin) resistance of the source network.
p|It is used to determine the condition for maximum power delivery to a load.
c|Condition for a DC Circuit
eq|R_L = R_{th}
li|$R_L$: load resistance.
li|$R_{th}$: Thevenin resistance.
c|Maximum Power
eq|P_{max} = \frac{V_{th}^2}{4R_{th}}
p|This theorem is useful in communication systems, electronic circuits and impedance matching.
h1|Bipolar Junction Transistor (BJT)
p|A Bipolar Junction Transistor (BJT) is a three-terminal semiconductor device used for amplification and switching of electrical signals.
p|It is called bipolar because both electrons and holes participate in the conduction of current.
p|It consists of three regions: Emitter, Base and Collector.
p|BJT is mainly classified into two types: NPN and PNP transistors.
c|Important Formula
eq|I_E = I_B + I_C
li|NPN: A transistor consisting of two N-type semiconductor layers separated by a thin P-type layer.
li|PNP: A transistor consisting of two P-type semiconductor layers separated by a thin N-type layer.
h1|Transistor Configurations (CE, CB and CC)
p|A transistor configuration refers to the way a transistor is connected in an electronic circuit.
c|There are three basic configurations:
h3|1. Common Emitter (CE) Configuration
p|In the Common Emitter configuration, the emitter terminal is common to both input and output circuits.
p|It provides high current and voltage gain and is widely used for signal amplification.
h3|2. Common Base (CB) Configuration
p|In the Common Base configuration, the base terminal is common to both input and output circuits.
p|It provides high voltage gain, low input resistance and current gain less than one.
h3|3. Common Collector (CC) Configuration
p|In the Common Collector configuration, the collector terminal is common to both input and output circuits.
p|It is also known as an Emitter Follower and provides high current gain and high input resistance.
h2|Comparison of Three Configurations
th|Characteristics | CE | CB | CC
tr|Common terminal | Emitter | Base | Collector
tr|Current gain | High | Less than 1 | High
tr|Voltage gain | High | High | Approximately 1
tr|Input resistance | Medium | Low | High
tr|Output resistance | High | High | Low
tr|Phase difference | 180° | 0° | 0°
tr|Main application | Amplifiers | High-frequency circuits | Impedance matching
c|Remember for exams:
li|CE = Common Emitter.
li|CB = Common Base.
li|CC = Common Collector.
li|CE is commonly used for amplification.
li|CB is useful in high-frequency applications.
li|CC is useful for impedance matching.
h2|Q-Point (Quiescent Point)
p|The Q-point (Quiescent Point) is the operating point of a transistor when no input signal is applied.
p|It represents the DC collector current ($I_C$) and collector-emitter voltage ($V_{CE}$) of the transistor.
p|It is also known as the Operating Point.
h2|Transistor as an Amplifier
p|A transistor works as an amplifier when it increases the strength or amplitude of a weak electrical signal.
p|It operates in the active region, where a small change in base current produces a larger change in collector current, resulting in an amplified output signal.
p|Transistors are commonly used as amplifiers in audio systems, radios and communication devices.
h2|Transistor as a Switch / Inverter
p|A transistor works as an electronic switch by operating in two regions: cut-off and saturation.
p|In the cut-off region, the transistor remains OFF and no collector current flows, while in the saturation region, it becomes fully ON and allows current to flow.
p|When used as an inverter, it produces an output opposite to the input signal (HIGH input gives LOW output and vice versa).
h2|Field Effect Transistor (FET)
p|A Field Effect Transistor (FET) is a three-terminal semiconductor device in which the flow of current is controlled by an electric field.
p|It is a voltage-controlled device and uses either electrons or holes as charge carriers.
p|Its three terminals are Gate, Source and Drain.
h2|MOSFET
p|A Metal Oxide Semiconductor Field Effect Transistor (MOSFET) is a type of FET in which the current flowing between the Drain and Source terminals is controlled by the voltage applied to the Gate terminal.
p|It has very high input impedance and is widely used in electronic switching and amplification circuits.
`},
{id:"ac", t:"AC circuits", s:String.raw`
h1|Sinusoidal Signal
p|A sinusoidal signal is a periodic signal that varies smoothly with time according to a sine or cosine function.
p|It repeats its waveform after a fixed interval of time.
h2|1. Mathematical Representation
c|A sinusoidal voltage is represented by:
eq|v(t) = V_m \sin(\omega t + \phi)
c|Where:
li|$v(t)$ – Instantaneous voltage
li|$V_m$ – Maximum or peak voltage
li|$\omega$ – Angular frequency
li|$t$ – Time
li|$\phi$ – Phase angle
c|Similarly, sinusoidal current is represented as:
eq|i(t) = I_m \sin(\omega t + \phi)
h2|2. Properties of Sinusoidal Signals
p|Amplitude: The maximum value reached by a sinusoidal signal from its zero reference level.
p|Time Period (T): The time required to complete one full cycle.
eq|T = \frac{1}{f}
p|Frequency (f): The number of complete cycles produced in one second. Its unit is Hertz (Hz).
eq|f = \frac{1}{T}
p|Angular Frequency (ω): The rate at which the signal changes its angular position with time.
eq|\omega = 2\pi f
p|Phase (φ): The angular position of a sinusoidal signal with respect to a reference point.
p|Instantaneous Value: The value of voltage or current at a particular instant of time.
h2|3. Important Values
th|Quantity | Meaning | Formula
tr|Peak value | Maximum signal value | $V_m$
tr|Peak-to-peak value | Difference between positive and negative peaks | $2V_m$
tr|Average value | Average over one complete cycle | $0$
tr|RMS value | Effective value of AC voltage | $\frac{V_m}{\sqrt{2}}$
h2|4. Relationship Between Frequency and Time Period
p|Frequency and time period are inversely proportional.
li|Higher frequency → Shorter time period.
li|Lower frequency → Longer time period.
h2|Summary
p|A sinusoidal signal is a fundamental periodic signal in AC circuits.
p|Its characteristics are determined by amplitude, frequency, time period, angular frequency and phase.
h2|5. Average and RMS Values
h3|Average Value
p|The average value of a sinusoidal signal is the arithmetic mean of its instantaneous values over a specified interval.
eq|V_{\mathrm{avg}} = \frac{2V_m}{\pi} \approx 0.637V_m
c|For a half-cycle.
h3|RMS Value
p|The RMS value is the effective value of an AC signal that produces the same heating effect as an equivalent DC signal.
eq|V_{\mathrm{rms}} = \frac{V_m}{\sqrt{2}} \approx 0.707V_m
h1|Impedance of RLC Elements and Complex Impedance
h2|1. Impedance of RLC Elements
p|Impedance (Z): Impedance is the total opposition offered by an AC circuit to the flow of alternating current.
p|It is the combined effect of resistance and reactance and is measured in Ohms (Ω).
p|In an AC circuit, resistance, inductance and capacitance offer different types of opposition to current.
h3|A. Impedance of Resistance (R)
p|A resistor opposes the flow of electric current by converting electrical energy into heat.
p|In a purely resistive AC circuit, voltage and current remain in the same phase.
eq|Z_R = R
h3|B. Impedance of Inductance (L)
p|An inductor opposes changes in current due to the induced back EMF.
p|Its opposition is called inductive reactance.
p|In a purely inductive circuit, current lags behind voltage by $90^\circ$.
eq|Z_L = j\omega L
h3|C. Impedance of Capacitance (C)
p|A capacitor opposes changes in voltage by storing and releasing electrical energy in its electric field.
p|Its opposition is called capacitive reactance.
p|In a purely capacitive circuit, current leads voltage by $90^\circ$.
eq|Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C}
h2|2. Complex Impedance
p|Complex impedance is the representation of total opposition offered by an AC circuit using both resistance and reactance.
p|It combines the real and imaginary parts of impedance and is expressed in complex form.
eq|Z = R + jX
c|Where:
li|$Z$ = Complex impedance
li|$R$ = Resistance (real part)
li|$X$ = Reactance (imaginary part)
li|$j$ = Imaginary operator, where $j = \sqrt{-1}$
h3|Complex Impedance of a Series RLC Circuit
p|In a series RLC circuit, resistance, inductance and capacitance are connected in series.
p|Therefore, their impedances are added to obtain the total complex impedance.
eq|Z = Z_R + Z_L + Z_C
eq|Z = R + j(X_L - X_C)
c|Where:
eq|X_L = \omega L = 2\pi fL
eq|X_C = \frac{1}{\omega C} = \frac{1}{2\pi fC}
h3|Magnitude of Complex Impedance
p|It represents the total opposition offered by the circuit to alternating current.
eq||Z| = \sqrt{R^2 + (X_L - X_C)^2}
h3|Phase Angle
p|It represents the phase difference between voltage and current in the circuit.
eq|\phi = \tan^{-1}\left(\frac{X_L - X_C}{R}\right)
h3|Nature of a Series RLC Circuit
p|The nature of the circuit depends on the relationship between inductive and capacitive reactance.
li|Inductive circuit: When $X_L > X_C$, current lags behind voltage.
li|Capacitive circuit: When $X_C > X_L$, current leads voltage.
li|Resonant circuit: When $X_L = X_C$, net reactance becomes zero and impedance is purely resistive.
h1|AC Power and Power Factor
p|In an AC circuit, voltage and current may have a phase difference.
p|Due to this phase difference, electrical power is divided into three types: real power, reactive power and apparent power.
h2|1. Real Power (P)
p|Real power is the actual power consumed by an electrical circuit to perform useful work, such as producing heat, light or mechanical motion.
li|Symbol: $P$
li|Unit: Watt (W)
eq|P = VI\cos\phi
h2|2. Reactive Power (Q)
p|Reactive power is the power that continuously moves between the source and reactive components (inductors and capacitors) of an AC circuit.
p|It does not perform useful work.
li|Symbol: $Q$
li|Unit: VAR (Volt-Ampere Reactive)
eq|Q = VI\sin\phi
h2|3. Apparent Power (S)
p|Apparent power is the total power supplied by the source in an AC circuit.
p|It is the product of RMS voltage and RMS current.
li|Symbol: $S$
li|Unit: VA (Volt-Ampere)
eq|S = VI
h2|4. Power Triangle
p|The relationship between real, reactive and apparent power is represented by a right-angled triangle called the power triangle.
c|The relationship is:
eq|S^2 = P^2 + Q^2
c|Where:
li|Base = Real Power (P)
li|Perpendicular = Reactive Power (Q)
li|Hypotenuse = Apparent Power (S)
li|Angle = Phase angle ($\phi$)
h2|5. Power Factor
p|Power factor is the ratio of real power to apparent power in an AC circuit.
p|It indicates how effectively the supplied electrical power is being used.
eq|PF = \cos\phi = \frac{P}{S}
li|Unity power factor: $PF = 1$
li|Low power factor: Indicates a larger reactive-power component relative to real power.
h2|6. Power Factor Correction
p|Power factor correction is the process of improving the power factor of an AC circuit, generally by reducing its reactive power.
p|In inductive loads, such as motors and transformers, power factor is usually low because current lags behind voltage.
p|Capacitor banks are connected in parallel with these loads to compensate for the inductive reactive power.
c|Required Capacitor Reactive Power
eq|Q_C = P(\tan\phi_1 - \tan\phi_2)
c|Where:
li|$Q_C$ = Required capacitor reactive power (VAR)
li|$P$ = Real power (W)
li|$\phi_1$ = Initial phase angle
li|$\phi_2$ = Desired phase angle
h3|Advantages of Power Factor Correction
li|Reduces reactive power demand.
li|Reduces current drawn from the supply.
li|Minimises power losses in transmission lines.
li|Improves voltage regulation.
li|Increases the efficiency of the electrical system.
h1|Series and Parallel Resonance
h2|1. Resonance in an RLC Circuit
p|Resonance is the condition in an AC circuit when inductive reactance becomes equal to capacitive reactance.
eq|X_L = X_C
p|At resonance, the net reactance becomes zero and the circuit behaves as a purely resistive circuit.
h2|2. Series Resonance
p|In a series RLC circuit, resistance, inductance and capacitance are connected in series.
p|When the circuit reaches resonance, inductive and capacitive reactances cancel each other.
p|As a result, impedance becomes minimum and equal to resistance, while current becomes maximum.
c|At series resonance:
eq|I_{\max} = \frac{V}{R}
h2|3. Parallel Resonance
p|In a parallel RLC circuit, resistance, inductance and capacitance are connected in parallel.
p|At resonance, inductive and capacitive branch currents cancel each other.
p|Therefore, the impedance of the circuit becomes maximum and the current drawn from the supply becomes minimum.
c|At parallel resonance:
li|Inductive reactance equals capacitive reactance.
li|Circuit impedance is maximum (ideal circuit).
li|Supply current is minimum.
li|Power factor is unity.
h2|4. Resonant Frequency
p|Resonant frequency is the frequency at which inductive reactance becomes equal to capacitive reactance.
c|Since $X_L = 2\pi fL$ and $X_C = \frac{1}{2\pi fC}$, the resonant frequency is:
eq|f_r = \frac{1}{2\pi\sqrt{LC}}
c|Where:
li|$f_r$ = Resonant frequency (Hz)
li|$L$ = Inductance (H)
li|$C$ = Capacitance (F)
h2|5. Quality Factor (Q-Factor)
p|Quality factor is a measure of the sharpness or selectivity of resonance in an RLC circuit.
p|It indicates how effectively a circuit responds to frequencies near its resonant frequency.
c|For a series RLC circuit:
eq|Q = \frac{\omega_r L}{R}
c|Or,
eq|Q = \frac{1}{\omega_r CR}
p|A higher Q-factor indicates sharper resonance and a narrower bandwidth.
h2|6. Bandwidth
p|Bandwidth is the range of frequencies between the lower and upper half-power frequencies of a resonant circuit.
eq|BW = f_2 - f_1
c|Where:
li|$f_1$ = Lower half-power frequency.
li|$f_2$ = Upper half-power frequency.
c|For a series RLC circuit:
eq|BW = \frac{R}{2\pi L}
h2|7. Relationship Between Q-Factor and Bandwidth
p|Quality factor and bandwidth are inversely proportional to each other.
eq|Q = \frac{f_r}{BW}
c|Therefore:
li|Higher Q-factor → Narrower bandwidth.
li|Lower Q-factor → Wider bandwidth.
h2|8. Difference Between Series and Parallel Resonance
th|Series Resonance | Parallel Resonance
tr|Impedance is minimum. | Impedance is maximum (ideal circuit).
tr|Supply current is maximum. | Supply current is minimum.
tr|Acts as an acceptor circuit. | Acts as a rejector circuit.
tr|Voltage and current are in phase. | Voltage and current are in phase.
`},
{id:"electronics", t:"Introduction to electronics and applications", s:String.raw`
h1|Signals
p|A signal is a physical quantity that carries information about a particular phenomenon or system.
p|It is generally represented as a function of time, space or another independent variable.
c|Signals are mainly classified into two types:
li|Analog Signals
li|Digital Signals
h2|Analog Signals
p|An analog signal is a continuous-time signal whose amplitude varies continuously with time and can have an infinite number of values within a given range.
p|In simple words, an analog signal changes smoothly with time without sudden jumps.
h3|Characteristics of Analog Signals
li|Analog signals are continuous in nature.
li|They can have infinitely many amplitude values within a given range.
li|Their amplitude changes smoothly with time.
li|They are more sensitive to noise and interference.
li|They are commonly used to represent natural physical quantities.
h3|Examples of Analog Signals
li|Human voice.
li|Temperature.
li|Sound waves.
h3|Applications of Analog Signals
li|Radio broadcasting.
li|Audio amplification.
li|Traditional telephone systems.
h2|Digital Signals
p|A digital signal is a signal that represents information using discrete values, usually in binary form (0 and 1).
p|In simple words, a digital signal changes between fixed levels instead of varying continuously.
h3|Characteristics of Digital Signals
li|Digital signals are discrete in amplitude.
li|They generally use binary values 0 and 1.
li|They are less sensitive to noise compared to analog signals in many practical systems.
li|They are easy to store, process and transmit using digital circuits.
li|They provide better reliability in data processing.
h3|Examples of Digital Signals
li|Computer data.
li|Digital clocks.
li|Digital calculators.
li|Mobile phone data.
h3|Applications of Digital Signals
li|Computers and laptops.
li|Digital communication.
li|Microprocessors.
h1|Introduction to Charge Carriers
p|Charge carriers are particles or entities that carry electric charge from one point to another, resulting in the flow of electric current through a material.
c|In electrical and electronic materials, the main charge carriers are:
li|Electrons
li|Holes
li|Ions
p|The type of charge carrier depends on the material and its physical properties.
h2|Types of Charge Carriers
h3|A. Electrons
p|Definition: Electrons are negatively charged subatomic particles that move through a conductor and produce electric current.
c|Characteristics:
li|Electrons carry a negative charge.
h3|B. Holes
p|Definition: A hole is the absence of an electron in a semiconductor's valence band and behaves like a positively charged carrier.
c|Characteristics:
li|Holes behave as positively charged carriers.
li|They are mainly found in semiconductor materials.
li|Their effective charge is $+1.6 \times 10^{-19}\,\mathrm{C}$.
p|Examples: Silicon and germanium semiconductors.
h3|C. Ions
p|Definition: Ions are electrically charged atoms or groups of atoms formed by gaining or losing electrons.
c|Types of ions:
li|Cations: Positively charged ions formed by losing electrons.
li|Anions: Negatively charged ions formed by gaining electrons.
c|Characteristics:
li|Ions carry positive or negative electric charges.
li|They move through electrolytes and ionic materials.
li|They are responsible for electrical conduction in electrolyte solutions.
p|Examples: Sodium ions (Na⁺), chloride ions (Cl⁻).
h2|Charge Carriers in Semiconductors
p|Semiconductors have two types of charge carriers: electrons and holes.
h3|A. P-Type Semiconductor
p|A P-type semiconductor is formed by doping a pure semiconductor with a trivalent impurity.
p|Examples: Boron, Aluminium and Gallium.
c|Characteristics:
li|Holes are the majority charge carriers.
li|Electrons are the minority charge carriers.
li|It is formed by adding a trivalent impurity.
li|Conduction mainly takes place due to holes.
h3|B. N-Type Semiconductor
p|An N-type semiconductor is formed by doping a pure semiconductor with a pentavalent impurity.
p|Examples: Phosphorus, Arsenic and Antimony.
c|Characteristics:
li|Electrons are the majority charge carriers.
li|Holes are the minority charge carriers.
li|It is formed by adding a pentavalent impurity.
li|Conduction mainly takes place due to electrons.
h1|Semiconductor Diode
h2|1. What is a Diode?
li|A diode is a two-terminal semiconductor device that allows current to flow in only one direction (forward) and blocks it in the opposite direction (reverse).
h2|2. P-N Junction
c|A P-N junction is formed by joining two types of semiconductor materials:
li|P-type: has more holes (positive charge carriers).
li|N-type: has more electrons (negative charge carriers).
li|At the junction, electrons and holes combine and create a region with no free carriers, called the depletion region, which acts as a small barrier (potential barrier) to the current.
h2|3. Forward Bias
li|P-side is connected to +ve terminal and N-side to −ve terminal.
li|This reduces the barrier and allows a large current to flow.
h2|4. Reverse Bias
li|P-side is connected to −ve terminal and N-side to +ve terminal.
li|This increases the barrier and allows only a very small current (leakage current).
h2|5. Practical Diode
li|A real diode is not ideal. It needs a small minimum voltage to start conducting, called the cut-in (or threshold) voltage.
c|Cut-in voltage (Vᵧ):
li|≈ 0.7 V for Silicon (Si)
li|≈ 0.3 V for Germanium (Ge)
h2|6. I–V Characteristics
li|It is a graph between the diode current (I) and diode voltage (V).
c|Graph labels:
li|Forward region (large current)
li|Reverse region (very small current)
li|Vᵧ (≈ 0.7 V for Si)
c|From the graph:
li|For V less than Vᵧ: current is almost zero.
li|At V ≈ Vᵧ: diode starts conducting.
li|For V greater than Vᵧ: current increases rapidly.
li|In reverse Bias: only a very small current flows (leakage current).
h2|7. Shockley Equation
c|The current through a diode is given by:
eq|I = I_s \left(e^{\frac{V}{\eta V_T}} - 1\right)
c|Where:
li|I → diode current
li|Iₛ → reverse saturation current (very small)
li|V → voltage across diode
li|η → ideality factor (≈ 1 to 2)
li|Vₜ → thermal voltage ≈ 26 mV (at room temperature)
h2|8. Diode Models
c|To analyze circuits, we use simple models of a diode:
th|Model | Idea (in simple words)
tr|1. Ideal Model | Perfect diode. Zero voltage drop when ON. No current when OFF.
tr|2. Constant Voltage Drop Model | Diode starts conducting at a fixed voltage (Vᵧ). Vᵧ ≈ 0.7 V (Si), 0.3 V (Ge).
tr|3. Piecewise Linear Model | More accurate model. Uses a fixed drop (Vᵧ) and a small series resistance (rₐ).
h2|Conclusion
p|A diode allows current in one direction, has a small cut-in voltage, and its behavior can be studied using the I–V graph, Shockley equation, and simple diode models.
h1|Breakdown Mechanism: Zener and Avalanche Breakdown
h2|1. Introduction
p|A PN junction diode normally allows current to flow in forward bias, while in reverse bias it allows only a very small leakage current.
p|When the reverse voltage is continuously increased, a stage is reached at which the reverse current suddenly increases to a very large value.
p|This phenomenon is called Breakdown.
p|The voltage at which this happens is called Breakdown Voltage (VBR).
c|There are two types of breakdown mechanisms:
li|Zener Breakdown
li|Avalanche Breakdown
p|Both occur under reverse bias, but their working mechanisms are different.
h2|2. Zener Breakdown
h3|Definition
p|Zener breakdown occurs in a heavily doped PN junction diode when a small reverse voltage produces a very strong electric field across its thin depletion region.
p|This field allows electrons to cross the junction through tunnelling, resulting in a sudden increase in reverse current.
h3|Working Principle
p|To understand Zener breakdown, first remember that a heavily doped PN junction has a very thin depletion region.
p|When reverse bias is applied, the electric field across this thin region becomes very strong.
p|Due to this strong electric field, electrons move directly from the valence band to the conduction band through a process called Tunnelling.
p|As a result, a large number of electrons become available for conduction, causing a sudden increase in reverse current.
h3|Important Points
li|Occurs in heavily doped diodes.
li|Depletion region is very thin.
li|Occurs at low reverse voltage.
li|Caused by a strong electric field.
li|Main mechanism: Tunnelling effect.
h2|3. Avalanche Breakdown
h3|Definition
p|Avalanche breakdown occurs in a lightly doped PN junction diode when a high reverse voltage is applied.
p|The charge carriers gain high energy and collide with atoms, producing more electron-hole pairs.
p|This process causes a sudden increase in reverse current.
h3|Working Principle
p|To understand Avalanche breakdown, remember that a lightly doped PN junction has a wide depletion region.
p|When a high reverse voltage is applied, the existing charge carriers gain high kinetic energy due to the electric field.
p|These high-energy carriers collide with atoms inside the depletion region.
p|Due to these collisions, new electron-hole pairs are generated.
p|These newly generated carriers also gain energy and collide with other atoms, producing even more electron-hole pairs.
p|This multiplication of charge carriers continues and causes a sudden increase in reverse current.
p|This phenomenon is called Impact Ionization.
h3|Important Points
li|Occurs in lightly doped diodes.
li|Depletion region is wide.
li|Occurs at high reverse voltage.
li|Caused by collisions of charge carriers.
li|Main mechanism: Impact Ionization.
h2|4. Connection Between Zener and Avalanche Breakdown
p|Both mechanisms are connected to the same basic concept: Reverse Bias in a PN Junction Diode.
p|However, the difference lies in the doping level, depletion region and mechanism responsible for breakdown.
p|Zener Breakdown: Heavy Doping → Thin Depletion Region → Strong Electric Field → Tunnelling → Sudden Increase in Reverse Current.
p|Avalanche Breakdown: Light Doping → Wide Depletion Region → High-Energy Charge Carriers → Collision with Atoms → Impact Ionization → Sudden Increase in Reverse Current.
h2|5. Difference Between Zener and Avalanche Breakdown
th|Basis | Zener Breakdown | Avalanche Breakdown
tr|Doping | Heavily doped | Lightly doped
tr|Depletion region | Thin | Wide
tr|Breakdown voltage | Low | High
tr|Main cause | Tunnelling effect | Impact ionization
tr|Electric field | Very strong | Accelerates charge carriers
tr|Working | Electrons cross through tunnelling | Carriers collide and generate more electron-hole pairs
h2|6. Conclusion
p|Breakdown in a PN junction diode occurs when a sufficiently high reverse voltage is applied and the reverse current suddenly increases.
p|Depending on the doping level and depletion region, breakdown takes place through two different mechanisms.
p|Zener breakdown occurs due to the tunnelling effect in heavily doped diodes, whereas Avalanche breakdown occurs due to impact ionization in lightly doped diodes.
h2|7. Quick Revision – Remember the Connection
th|Concept | Remember
tr|Reverse Bias | Depletion region increases
tr|Breakdown Voltage | Voltage at which reverse current suddenly increases
tr|Zener Breakdown | Heavy doping + Thin region + Tunnelling
tr|Avalanche Breakdown | Light doping + Wide region + Impact ionization
h3|Most Important Exam Keywords
li|Zener = Tunnelling Effect
li|Avalanche = Impact Ionization
li|Zener = Heavily Doped
li|Avalanche = Lightly Doped
li|Both = Reverse Bias
p|Exam Tip: For a university examination, always include the definition, working principle, important points, comparison table and a labelled diagram of both breakdown mechanisms.
h1|Zener Diode as a Voltage Regulator
h2|1. Introduction
p|A Zener diode is a special type of PN junction diode designed to operate in the reverse breakdown region.
p|It is commonly used as a Voltage Regulator because it maintains an almost constant output voltage even when the input voltage or load current changes.
h2|2. Working Principle
p|A Zener diode is connected in reverse bias across the load resistance.
p|When the input voltage increases or decreases, the Zener diode adjusts its reverse current to maintain an almost constant voltage across the load.
p|The voltage across the Zener diode remains approximately equal to its Zener voltage (Vz).
c|Therefore:
eq|V_{\mathrm{out}} \approx V_Z
h2|3. Working
li|The Zener diode is connected in reverse bias across the load.
li|When the input voltage reaches the Zener breakdown voltage, the diode starts conducting.
li|If the input voltage increases, the Zener current increases, helping maintain constant output voltage.
li|If the input voltage decreases, the Zener current decreases.
li|In this way, the output voltage remains almost constant.
h2|4. Applications
li|Voltage regulation in power supplies.
li|Protection of electronic circuits against voltage fluctuations.
li|Providing a stable reference voltage.
h2|5. Conclusion
p|A Zener diode works as a voltage regulator by maintaining an almost constant voltage across the load.
p|It operates in the reverse breakdown region and is widely used in electronic power supply circuits.
h1|Photodiode as a Light Sensor
h2|1. Introduction
p|A photodiode is a special type of semiconductor diode that converts light energy into electrical current.
p|It is mainly used to detect the presence and intensity of light.
p|A photodiode normally operates in reverse bias.
h2|2. Working Principle
p|A photodiode works on the principle of the Photoelectric Effect.
p|When light falls on the PN junction of a photodiode, it produces electron-hole pairs.
p|These charge carriers create a reverse current in the circuit.
p|As the intensity of light increases, more electron-hole pairs are generated, resulting in an increase in photocurrent.
h2|3. Working
li|A photodiode is connected in reverse bias.
li|When light falls on the depletion region, electron-hole pairs are generated.
li|These charge carriers move due to the electric field across the junction.
li|As a result, a reverse current called photocurrent starts flowing.
li|When the intensity of light increases, the photocurrent also increases.
p|Therefore, a photodiode can be used to detect and measure light intensity.
h2|4. Applications
li|Automatic street lights.
li|Light detection systems.
li|Remote control receivers.
li|Optical communication systems.
li|Camera light sensors.
li|Automatic brightness control.
h2|5. Conclusion
p|A photodiode is a light-sensitive semiconductor device that converts light into electrical current.
p|It operates mainly in reverse bias, and its photocurrent increases with the intensity of incident light.
p|Remember: More Light → More Electron-Hole Pairs → More Photocurrent.
h1|Rectification: Definition, Types and Performance
h2|1. Definition of Rectification
p|Rectification is the process of converting Alternating Current (AC) into Direct Current (DC) using semiconductor diodes.
p|In an AC supply, the direction of current changes periodically, whereas DC flows in only one direction.
p|A rectifier uses diodes to convert AC into DC by allowing current to flow in one direction.
h2|2. Types of Rectification
c|Rectification is mainly classified into two types:
li|Half-Wave Rectification
li|Full-Wave Rectification
c|Full-wave rectification is further classified into:
li|Centre-Tapped Full-Wave Rectifier
li|Bridge Rectifier
h2|3. Half-Wave Rectification
p|Half-wave rectification is the process of converting only one half-cycle of an AC signal into pulsating DC, while the other half-cycle is blocked by the diode.
h3|Working
li|During the positive half-cycle, the diode becomes forward biased and allows current to flow through the load.
li|During the negative half-cycle, the diode becomes reverse biased and blocks current.
li|As a result, only one half of the AC waveform appears across the load.
h3|Important Points
li|Uses only one diode.
li|Converts only one half-cycle of AC into DC.
li|Output is pulsating DC.
li|Efficiency is comparatively low.
h2|4. Full-Wave Rectification
p|Full-wave rectification is the process of converting both positive and negative half-cycles of an AC signal into pulsating DC.
h3|Working
li|During the positive half-cycle, the diode arrangement allows current to flow through the load.
li|During the negative half-cycle, another diode or diode pair conducts.
li|In both half-cycles, current flows through the load in the same direction.
li|As a result, both halves of the AC signal are converted into pulsating DC.
h3|Important Points
li|Uses both half-cycles of AC.
li|Produces pulsating DC.
li|Output is smoother than half-wave rectification.
li|Efficiency is higher than half-wave rectification.
h2|5. Bridge Rectifier
p|A bridge rectifier is a type of full-wave rectifier that uses four diodes connected in a bridge arrangement to convert both half-cycles of AC into pulsating DC.
h3|Working
p|A bridge rectifier uses four diodes, but only two diodes conduct during each half-cycle.
li|During the positive half-cycle, one pair of diodes becomes forward biased and allows current to flow through the load.
li|During the negative half-cycle, the other pair of diodes conducts.
li|In both cases, the direction of current through the load remains the same.
li|Therefore, both half-cycles of AC are converted into pulsating DC.
h3|Important Points
li|Uses four diodes.
li|Does not require a centre-tapped transformer.
li|Uses both half-cycles of AC.
li|Current flows through the load in the same direction.
li|Provides better rectification efficiency than a half-wave rectifier.
h2|6. Ripple Factor
p|Ripple factor is the ratio of the RMS value of the AC component to the DC component present in the rectifier output.
p|It tells us how much unwanted AC variation (ripple) is present in the DC output.
c|Ripple Factor (γ):
eq|\gamma = \frac{\text{RMS value of AC component}}{\text{DC component}}
c|It can also be written as:
eq|\gamma = \sqrt{\left(\frac{I_{\mathrm{rms}}}{I_{\mathrm{dc}}}\right)^2 - 1}
h3|Ripple Factor Values
li|Half-Wave Rectifier = 1.21
li|Full-Wave Rectifier = 0.482
h3|Explanation
p|A lower ripple factor means a smoother DC output.
p|Therefore, a full-wave rectifier produces a smoother output than a half-wave rectifier because its ripple factor is lower.
h2|7. Rectification Efficiency
p|Rectification efficiency is the ratio of DC output power to AC input power of a rectifier.
p|It tells us how effectively a rectifier converts AC power into DC power.
c|Rectification Efficiency (η):
eq|\eta = \frac{\text{DC output power}}{\text{AC input power}} \times 100\%
h3|Efficiency Values (Maximum Ideal Values)
li|Half-Wave Rectifier = 40.6%
li|Full-Wave Rectifier = 81.2%
h3|Explanation
p|A full-wave rectifier has higher efficiency because it uses both half-cycles of the AC input, whereas a half-wave rectifier uses only one half-cycle.
p|Therefore, full-wave rectification converts AC into DC more efficiently.
h2|8. Comparison Between Half-Wave and Full-Wave Rectifiers
th|Basis | Half-Wave | Full-Wave
tr|Diodes | 1 | 2 or 4
tr|AC cycles used | One half-cycle | Both half-cycles
tr|Ripple factor | 1.21 | 0.482
tr|Maximum efficiency | 40.6% | 81.2%
tr|Output | Pulsating DC | Pulsating DC
tr|Output smoothness | Less smooth | Smoother
h2|9. Conclusion
p|Rectification is an important application of semiconductor diodes used to convert AC into DC.
p|It is mainly classified into half-wave and full-wave rectification.
p|Full-wave rectification includes centre-tapped and bridge rectifiers.
p|A bridge rectifier uses four diodes and does not require a centre-tapped transformer.
p|Full-wave rectifiers have higher efficiency and lower ripple factor than half-wave rectifiers, making them more suitable for DC power supplies.
h2|10. Quick Revision
th|Topic | Key Point
tr|Rectification | AC to DC
tr|Half-Wave | One diode, one half-cycle
tr|Full-Wave | Both half-cycles
tr|Bridge Rectifier | Four diodes
tr|Ripple Factor | Measures AC variation in DC output
tr|Efficiency | Measures AC-to-DC power conversion
c|Remember:
li|Lower ripple factor = Smoother DC.
li|Higher efficiency = Better AC-to-DC conversion.
li|Bridge rectifier = Four diodes + Both half-cycles.
`}
];
