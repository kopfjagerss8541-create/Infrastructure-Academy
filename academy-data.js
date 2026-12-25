// Authored instructional modules; built from content/*.txt.
window.SCHOOLS=[
 {
  "id": "foundations",
  "title": "Engineering & mineral foundations",
  "short": "Foundations",
  "sub": "Physical science, materials and the industrial lifecycle",
  "count": 25,
  "lab": "stress",
  "metric": "Material properties and qualified production",
  "sources": [
   [
    "University physics · OpenStax",
    "https://openstax.org/subjects/physics"
   ],
   [
    "USGS · Mineral Commodity Summaries",
    "https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries"
   ],
   [
    "USGS · Geology education",
    "https://www.usgs.gov/educational-resources/geology-education"
   ],
   [
    "PhET · Circuit law practice",
    "https://phet.colorado.edu/en/activities/5623"
   ]
  ],
  "video": [
   "DOE · Measuring power and energy",
   "https://bsesc.energy.gov/teaching-materials/building-science-education-1-2-measuring-power-and-energy"
  ],
  "reading": [
   [
    "Protection of Critical Infrastructure",
    "Quality management and planning concepts"
   ]
  ],
  "modules": [
   {
    "id": "foundations-m1",
    "level": 1,
    "title": "Dimensions and engineering units · Algebra, ratios and trigonometry",
    "lessons": [
     {
      "id": "foundations-l1",
      "level": 1,
      "title": "Dimensions and engineering units",
      "text": "Engineering numbers are not meaningful without units. A force measured in newtons is not a pressure measured in pascals; pressure is force divided by area. Convert all quantities to a consistent unit system before substituting into an equation. Dimensional analysis checks that both sides of an equation describe the same physical kind of quantity.",
      "prompt": "A force of 240 N acts uniformly over 0.12 m². What is the average pressure?",
      "answer": "2,000 Pa — divide force by area. A result in N alone would not describe pressure."
     },
     {
      "id": "foundations-l2",
      "level": 1,
      "title": "Algebra, ratios and trigonometry",
      "text": "Engineering equations express relationships among variables. Isolating an unknown changes the representation without changing the relationship. A vector is different from a scalar because it has direction. Resolve a force into perpendicular components using sine and cosine; the squared component magnitudes add to the squared resultant for orthogonal axes.",
      "prompt": "A 10 N vector makes an angle of 60° with the horizontal. What is its horizontal component?",
      "answer": "5 N, because 10 cos(60°) = 5."
     }
    ]
   },
   {
    "id": "foundations-m2",
    "level": 1,
    "title": "Calculus and rates of change · Statics, dynamics and free-body models",
    "lessons": [
     {
      "id": "foundations-l3",
      "level": 1,
      "title": "Calculus and rates of change",
      "text": "A derivative is the instantaneous rate at which one quantity changes relative to another. Velocity is the derivative of displacement; acceleration is the derivative of velocity. An integral accumulates small contributions over an interval. An energy meter effectively accumulates power over time. The distinction between an instantaneous rate and an accumulated amount is essential in utility work.",
      "prompt": "A constant teaching load operates at 0.5 kW for 4 hours. Find the energy used.",
      "answer": "2 kWh. Energy is the integral of power over duration."
     },
     {
      "id": "foundations-l4",
      "level": 1,
      "title": "Statics, dynamics and free-body models",
      "text": "Statics considers bodies with zero acceleration; the vector sum of forces and total moment must balance. Dynamics considers acceleration, with net force proportional to mass. A free-body diagram isolates the chosen object and labels external forces. Do not confuse force, energy and momentum: they have different dimensions and represent different things.",
      "prompt": "A 4 kg cart experiences a net 8 N force. Find the acceleration.",
      "answer": "2 m/s², from F = ma."
     }
    ]
   },
   {
    "id": "foundations-m3",
    "level": 1,
    "title": "Stress, strain and mechanical properties · Fluid mechanics and pressure",
    "lessons": [
     {
      "id": "foundations-l5",
      "level": 1,
      "title": "Stress, strain and mechanical properties",
      "text": "Normal stress is force per cross-sectional area. Strain is extension divided by original length. In a linear-elastic region, stress is proportional to strain; the slope is Young's modulus. Yield marks the onset of permanent deformation, while toughness relates to energy absorbed before fracture. Hardness and stiffness are not synonyms.",
      "prompt": "Two equal-size specimens see the same elastic stress. Which strains less: the higher or lower modulus specimen?",
      "answer": "The higher-modulus specimen, since strain = stress/modulus."
     },
     {
      "id": "foundations-l6",
      "level": 1,
      "title": "Fluid mechanics and pressure",
      "text": "Liquids are nearly incompressible under many ordinary conditions, while gases change density appreciably with pressure. A fluid's mass flow rate equals density times volume flow rate. Static pressure increases with depth in a liquid at rest; flowing fluids also exchange kinetic and potential energy. Conservation equations require a clearly stated control volume.",
      "prompt": "A laboratory beaker collects 0.6 L in 12 s. Find average volume flow.",
      "answer": "0.05 L/s. This is a classroom measurement, not a utility operating rate."
     }
    ]
   },
   {
    "id": "foundations-m4",
    "level": 1,
    "title": "Thermodynamics and energy conservation",
    "lessons": [
     {
      "id": "foundations-l7",
      "level": 1,
      "title": "Thermodynamics and energy conservation",
      "text": "The first law relates changes in stored energy to heat and work exchanged with the surroundings. A heat engine converts a fraction of supplied thermal energy into useful work; the rest leaves as rejected heat or other losses. Efficiency compares useful output with input. Heat and temperature are different: one is energy transferred, the other a thermal state variable.",
      "prompt": "A bench demo receives 500 J and produces 125 J of work. Compute the efficiency.",
      "answer": "25 percent; useful work divided by energy input."
     }
    ]
   },
   {
    "id": "foundations-m5",
    "level": 1,
    "title": "Heat transfer: conduction, convection, radiation",
    "lessons": [
     {
      "id": "foundations-l8",
      "level": 1,
      "title": "Heat transfer: conduction, convection, radiation",
      "text": "Conduction transfers energy by interactions within a material; convection transports thermal energy in moving fluid; radiation transfers energy through electromagnetic emission. Thermal conductivity describes the ability of a material to conduct heat. Increasing the relevant area can increase heat transfer, while insulation reduces conduction. A complete analysis includes boundary conditions and uncertainty.",
      "prompt": "Why does a finned heat sink generally outperform an equally sized smooth block?",
      "answer": "Fins increase surface area for convective and radiative exchange when properly designed."
     }
    ]
   },
   {
    "id": "foundations-m6",
    "level": 1,
    "title": "Electrical circuits and electromagnetism",
    "lessons": [
     {
      "id": "foundations-l9",
      "level": 1,
      "title": "Electrical circuits and electromagnetism",
      "text": "Electric current measures charge flow; voltage measures energy per charge. Ohm's law relates voltage, current and resistance for an ohmic element. Moving charge creates a magnetic field, and changing magnetic flux can induce voltage. Circuit theory uses conservation of charge at nodes and energy around loops. Real materials exhibit temperature and frequency dependence.",
      "prompt": "A 6 V classroom supply drives a 12 Ω resistor. Find current and power.",
      "answer": "0.5 A and 3 W (I = V/R, P = VI)."
     }
    ]
   },
   {
    "id": "foundations-m7",
    "level": 1,
    "title": "Chemistry: atoms, bonding and reactions",
    "lessons": [
     {
      "id": "foundations-l10",
      "level": 1,
      "title": "Chemistry: atoms, bonding and reactions",
      "text": "Elements are classified by proton number. Chemical bonds arise from interactions of electrons and nuclei. Ionic, covalent and metallic structures exhibit different electrical and mechanical properties. Reactions rearrange atoms and conserve elemental mass; chemical equilibrium is dynamic, not an absence of molecular activity. Material compatibility depends on environment as well as composition.",
      "prompt": "Why can copper conduct electricity well while many ceramic insulators do not?",
      "answer": "Mobile electrons in metallic bonding can transport charge; many ceramic structures lack comparable mobile carriers."
     }
    ]
   },
   {
    "id": "foundations-m8",
    "level": 1,
    "title": "Probability, statistics and uncertainty",
    "lessons": [
     {
      "id": "foundations-l11",
      "level": 1,
      "title": "Probability, statistics and uncertainty",
      "text": "A measurement is an estimate with uncertainty, not an exact truth. Repeated measurements reveal dispersion; the mean summarizes central tendency and standard deviation describes spread. A systematic offset can remain even with many precise readings. Calibration relates an instrument to a traceable reference. Never infer accuracy solely from repeatability.",
      "prompt": "A scale repeats a reading within 0.01 kg but reads 0.3 kg high on a reference mass. What is the problem?",
      "answer": "Systematic bias: good repeatability does not guarantee accuracy."
     }
    ]
   },
   {
    "id": "foundations-m9",
    "level": 2,
    "title": "Geology and mineral formation · Mineral exploration and mining principles",
    "lessons": [
     {
      "id": "foundations-l12",
      "level": 2,
      "title": "Geology and mineral formation",
      "text": "Minerals have characteristic chemical composition and crystal structure. Igneous rocks crystallize from melts, sedimentary materials accumulate and change at the surface, and metamorphism transforms existing rocks under different physical conditions. An ore is a mineral-bearing material with potential economic value; a mineral resource and a reserve have different technical and economic meanings.",
      "prompt": "Why is a mineral deposit not equivalent to a commercially qualified product?",
      "answer": "Extraction, processing, verification, permissions, economics and logistics intervene."
     },
     {
      "id": "foundations-l13",
      "level": 2,
      "title": "Mineral exploration and mining principles",
      "text": "Geologists use samples and evidence to build and revise models of subsurface materials. Surface and underground mining are broad approaches governed by geology, environmental obligations, worker safety and engineering economics. Excavators, haulage machinery and drilling equipment perform distinct material-handling roles; designs vary by project. Mine closure is part of lifecycle planning.",
      "prompt": "Explain why a high-grade sample cannot establish the value of an entire deposit.",
      "answer": "Sampling representativeness, geological variability, recovery, cost and permissions must be evaluated."
     }
    ]
   },
   {
    "id": "foundations-m10",
    "level": 2,
    "title": "Comminution and mineral separation",
    "lessons": [
     {
      "id": "foundations-l14",
      "level": 2,
      "title": "Comminution and mineral separation",
      "text": "Crushers and mills reduce particle size, freeing some mineral grains from surrounding material. Screens classify by size; separation methods exploit differences in density, magnetic response or surface properties. Recovery measures useful constituent captured while grade measures concentration in the product. Higher grade does not necessarily mean higher recovery.",
      "prompt": "A 100 g sample contains 20 g of useful material; 15 g is recovered in a 30 g concentrate. Calculate grade and recovery.",
      "answer": "Grade = 50%; constituent recovery = 75%."
     }
    ]
   },
   {
    "id": "foundations-m11",
    "level": 2,
    "title": "Copper and aluminum · Iron, steel, titanium and tungsten",
    "lessons": [
     {
      "id": "foundations-l15",
      "level": 2,
      "title": "Copper and aluminum",
      "text": "Copper is valued for low electrical resistivity, ductility and useful thermal conduction. Aluminum has lower density and forms a protective oxide film; its conductivity per unit cross-sectional area differs from copper's. Engineers compare mass, conductivity, strength, joints, corrosion compatibility, manufacturing and cost. A substitution requires a new specification and qualified acceptance.",
      "prompt": "Why is a lighter conductor not automatically a direct replacement for copper?",
      "answer": "Its geometry, electrical and thermal properties, mechanical behavior and joint compatibility differ."
     },
     {
      "id": "foundations-l16",
      "level": 2,
      "title": "Iron, steel, titanium and tungsten",
      "text": "Iron-based alloys provide a broad range of structural properties. Carbon content, alloying and heat treatment affect steel microstructure and performance. Titanium alloys are used where strength-to-mass and corrosion resistance justify processing expense. Tungsten has high density and high melting temperature; its compounds can create wear-resistant tool materials. Material selection is application-dependent.",
      "prompt": "What distinguishes hardness from toughness?",
      "answer": "Hardness resists local indentation; toughness concerns energy absorption before fracture."
     }
    ]
   },
   {
    "id": "foundations-m12",
    "level": 2,
    "title": "Lithium, nickel, cobalt and graphite",
    "lessons": [
     {
      "id": "foundations-l17",
      "level": 2,
      "title": "Lithium, nickel, cobalt and graphite",
      "text": "Rechargeable battery chemistries use different combinations of cathode, anode, electrolyte and current collector materials. Lithium ions can reversibly transfer between electrode structures; graphite is commonly employed in anodes. Nickel and cobalt appear in some cathode formulations, while others use different elements. Chemistry determines tradeoffs in capacity, cycling, safety stewardship and sourcing.",
      "prompt": "Why is battery chemistry more informative than the statement “contains lithium”?",
      "answer": "The electrode compositions, design and management determine performance and lifecycle tradeoffs."
     }
    ]
   },
   {
    "id": "foundations-m13",
    "level": 2,
    "title": "Silicon, gallium and germanium",
    "lessons": [
     {
      "id": "foundations-l18",
      "level": 2,
      "title": "Silicon, gallium and germanium",
      "text": "Semiconductors have electrical behavior between typical metals and insulators. Controlled composition and device structure shape charge-carrier behavior. Silicon dominates many electronic applications; gallium compounds and germanium appear in selected optoelectronic and high-performance devices. Crystal fabrication and verification require precise industrial processes. Not all semiconductor materials are interchangeable.",
      "prompt": "Why do semiconductors differ from conductors in their usefulness for switching and sensing?",
      "answer": "Their carrier behavior can be deliberately controlled by fields, composition and device structure."
     }
    ]
   },
   {
    "id": "foundations-m14",
    "level": 2,
    "title": "Rare-earth elements and magnetic materials",
    "lessons": [
     {
      "id": "foundations-l19",
      "level": 2,
      "title": "Rare-earth elements and magnetic materials",
      "text": "Rare-earth elements are a chemical group; some are useful in magnetic, optical or catalytic materials. A permanent magnet's performance depends on its composition, processing and temperature characteristics. Rare earths may be geologically dispersed even when total crustal abundance is substantial. Extraction, separation and refining determine qualified supply.",
      "prompt": "Why is a mineral occurrence not the same as supply of an engineered magnet?",
      "answer": "Chemical separation, alloy processing, manufacture, quality qualification and commerce are required."
     }
    ]
   },
   {
    "id": "foundations-m15",
    "level": 2,
    "title": "Cement, concrete, polymers, ceramics and composites",
    "lessons": [
     {
      "id": "foundations-l20",
      "level": 2,
      "title": "Cement, concrete, polymers, ceramics and composites",
      "text": "Cement is a binder; concrete combines binder, water and aggregate into an engineered composite. Polymers provide properties such as flexibility, low density and insulation. Ceramics often resist heat and wear but may be brittle. A fiber composite combines constituents to tailor stiffness, strength and mass. Interfaces and environmental compatibility matter.",
      "prompt": "Why can reinforced concrete support types of loading that unreinforced concrete handles poorly?",
      "answer": "The constituents provide complementary properties, with reinforcement contributing tensile capacity."
     }
    ]
   },
   {
    "id": "foundations-m16",
    "level": 3,
    "title": "Refining, metallurgy and alloy production",
    "lessons": [
     {
      "id": "foundations-l21",
      "level": 3,
      "title": "Refining, metallurgy and alloy production",
      "text": "Refining removes or manages impurities to meet material specifications. Smelting and other industrial conversion processes transform mineral feedstock into usable material classes. Casting solidifies material in a form; working and heat treatment alter microstructure. Alloying adjusts composition to achieve particular characteristics. Test coupons and certificates support acceptance.",
      "prompt": "Why can two nominally identical alloys differ in mechanical behavior?",
      "answer": "Heat treatment, processing history and microstructure can differ."
     }
    ]
   },
   {
    "id": "foundations-m17",
    "level": 4,
    "title": "Manufacturing machines and measurement",
    "lessons": [
     {
      "id": "foundations-l22",
      "level": 4,
      "title": "Manufacturing machines and measurement",
      "text": "Machine tools control the relative movement of tools and workpieces. A lathe typically turns work, a mill uses a rotating cutter, and a press shapes a material through force. Fixtures establish repeatable placement. Calipers, micrometers and other instruments measure the resulting geometry. Acceptance compares measurement results with specified tolerances.",
      "prompt": "Why does an adjustable machine not guarantee a conforming product?",
      "answer": "Tool condition, material behavior, fixtures, process control and measurement uncertainty also matter."
     }
    ]
   },
   {
    "id": "foundations-m18",
    "level": 5,
    "title": "From material to qualified engineered product",
    "lessons": [
     {
      "id": "foundations-l23",
      "level": 5,
      "title": "From material to qualified engineered product",
      "text": "A product is an engineered combination of reliably specified materials, dimensions, interfaces and documented performance. A bill of materials identifies approved items; drawings specify geometry and tolerances. Manufacturing and inspection establish conformance, while a purchase specification describes acceptance. Traceability allows a team to connect finished items to appropriate evidence.",
      "prompt": "Which matters more for acceptance: matching appearance or matching verified specification?",
      "answer": "Verified specification and acceptance evidence, not appearance alone."
     }
    ]
   },
   {
    "id": "foundations-m19",
    "level": 6,
    "title": "Construction, commissioning and lifecycle",
    "lessons": [
     {
      "id": "foundations-l24",
      "level": 6,
      "title": "Construction, commissioning and lifecycle",
      "text": "A project progresses from requirements through design review, procurement, construction, acceptance and handover. Commissioning demonstrates that functions satisfy approved requirements under authorized procedures. Documentation records what was accepted, by whom and under what conditions. The operating organization then maintains the asset and eventually retires or renews it.",
      "prompt": "What distinguishes commissioning from merely finishing construction?",
      "answer": "Commissioning verifies specified performance and records acceptance evidence."
     }
    ]
   },
   {
    "id": "foundations-m20",
    "level": 7,
    "title": "Operations and measurement assurance",
    "lessons": [
     {
      "id": "foundations-l25",
      "level": 7,
      "title": "Operations and measurement assurance",
      "text": "An operation converts inputs into a service or product. Operators gather validated observations, compare them with approved limits and document deviations under their organization's procedures. Units, instruments, measurement uncertainty and qualified interpretation contribute to sound operating decisions.",
      "prompt": "Why should an observation be checked before it becomes a management metric?",
      "answer": "Measurement validity, definitions and context determine whether the metric reflects the intended outcome."
     }
    ]
   },
   {
    "id": "foundations-m21",
    "level": 8,
    "title": "Maintenance and material recycling",
    "lessons": [
     {
      "id": "foundations-l26",
      "level": 8,
      "title": "Maintenance and material recycling",
      "text": "Preventive service follows justified maintenance plans; condition-based service uses validated observations. Wear, contamination, corrosion and fatigue are general degradation mechanisms. Qualified personnel decide whether repair or replacement is appropriate. Recycling recovers materials, but quality and composition still need verification before reuse.",
      "prompt": "Does recycled material automatically meet the original engineering specification?",
      "answer": "No; composition, properties, traceability and acceptance must be verified."
     }
    ]
   },
   {
    "id": "foundations-m22",
    "level": 9,
    "title": "Lifecycle economics and procurement",
    "lessons": [
     {
      "id": "foundations-l27",
      "level": 9,
      "title": "Lifecycle economics and procurement",
      "text": "Purchase price is one part of ownership cost. Installation, energy, labor, consumables, maintenance, disposal and residual value may contribute. For a transparent comparison, specify the time horizon, discount assumptions and cost boundary. Lead time is a documented project estimate rather than a fixed property of a machine.",
      "prompt": "A teaching tool costs $300 plus $40/year to maintain for five years. Undiscounted total?",
      "answer": "$500, excluding costs not stated."
     }
    ]
   },
   {
    "id": "foundations-m23",
    "level": 10,
    "title": "Reliability and measurement of recovery",
    "lessons": [
     {
      "id": "foundations-l28",
      "level": 10,
      "title": "Reliability and measurement of recovery",
      "text": "Reliability concerns the probability of performing a defined function under specified conditions; availability concerns whether the service meets criteria over a period. Use records and approved definitions to inform maintenance and recovery evaluation. An exercise tests assumptions and responsibilities but does not prove universal preparedness.",
      "prompt": "A practice service meets its criteria for 98 of 100 observed hours. Find observed availability.",
      "answer": "98%; define the observation interval and service criteria."
     }
    ]
   },
   {
    "id": "foundations-m24",
    "level": 11,
    "title": "Global commodities and logistics",
    "lessons": [
     {
      "id": "foundations-l29",
      "level": 11,
      "title": "Global commodities and logistics",
      "text": "Mineral trade connects geology, mines, processors, manufacturers, carriers and buyers. Prices depend on grade, quality, market conditions, contracts and transportation; production statistics must distinguish ore, contained element and refined product. USGS commodity summaries provide international aggregate data. Commercial custody requires reliable documentation and qualified receipt.",
      "prompt": "Why can two shipments weighing the same have different economic value?",
      "answer": "Composition, qualification, quality, logistics and contract terms differ."
     }
    ]
   },
   {
    "id": "foundations-m25",
    "level": 12,
    "title": "Engineering design reasoning and capstone",
    "lessons": [
     {
      "id": "foundations-l30",
      "level": 12,
      "title": "Engineering design reasoning and capstone",
      "text": "A defensible engineering explanation connects the service objective, physical principles, material selection, measurement, lifecycle and constraints. Distinguish design assumptions from measured evidence, and compare alternatives on equivalent functional boundaries. Write a concept report about a fictional teaching machine and identify limits of your calculations.",
      "prompt": "What should accompany every calculated answer in a professional report?",
      "answer": "Units, assumptions, scope, inputs, uncertainty and a statement of what the result establishes."
     }
    ]
   }
  ]
 },
 {
  "id": "electricity",
  "title": "Electricity & energy infrastructure",
  "short": "Electricity",
  "sub": "Generation, electrical science, delivery and end use",
  "count": 25,
  "lab": "transformer",
  "metric": "Essential-service continuity · restoration performance",
  "sources": [
   [
    "EIA · Electricity explained",
    "https://www.eia.gov/energyexplained/electricity/"
   ],
   [
    "EIA · How electricity is generated",
    "https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php"
   ],
   [
    "DOE · Explore a wind turbine (illustrated)",
    "https://www.energy.gov/cmei/systems/explore-wind-turbine"
   ],
   [
    "EIA · Electricity delivery",
    "https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php"
   ]
  ],
  "video": [
   "DOE · Wind Turbines 101 and multimedia",
   "https://www.energy.gov/cmei/systems/multimedia"
  ],
  "reading": [
   [
    "Deterring Attacks Against the Power Grid",
    "High-level mission resilience and service-assurance conclusions"
   ],
   [
    "Energy Infrastructure Protection and Homeland Security",
    "Workplace process safety and environmental stewardship"
   ]
  ],
  "modules": [
   {
    "id": "electricity-m1",
    "level": 1,
    "title": "Electric charge, current and voltage · Ohm, Kirchhoff and circuit energy",
    "lessons": [
     {
      "id": "electricity-l1",
      "level": 1,
      "title": "Electric charge, current and voltage",
      "text": "Charge is a conserved property of matter. Electric fields exert forces on charge; conductors permit mobile charge carriers to respond. Current is charge per time and voltage is energy per charge. Resistance converts electrical energy to thermal energy in a resistive element. A circuit requires a potential difference and suitable conducting path, not simply a voltage label.",
      "prompt": "A teaching resistor of 8 Ω is supplied with 4 V. Find current.",
      "answer": "0.5 A via Ohm's law."
     },
     {
      "id": "electricity-l2",
      "level": 1,
      "title": "Ohm, Kirchhoff and circuit energy",
      "text": "Kirchhoff's current law expresses charge balance at a node; the voltage law expresses energy balance around an ideal circuit loop. Series resistances add; parallel branches share potential difference and conductance adds. Electrical power is the rate of energy conversion, P = VI for DC. Distinguish kW from kWh throughout engineering work.",
      "prompt": "Two 10 Ω resistors in series on a 10 V training supply carry what current?",
      "answer": "0.5 A, because the equivalent resistance is 20 Ω."
     }
    ]
   },
   {
    "id": "electricity-m2",
    "level": 1,
    "title": "AC, DC, phase and electromagnetic fields",
    "lessons": [
     {
      "id": "electricity-l3",
      "level": 1,
      "title": "AC, DC, phase and electromagnetic fields",
      "text": "Direct current has a consistent direction in an ideal DC circuit. Alternating signals change sign. Frequency measures cycles per second; RMS indicates the effective heating value of a sinusoid. In three-phase systems the ideal waveforms have evenly spaced phase relationships. Inductors store energy in magnetic fields; capacitors store it in electric fields. Reactive power and real power are distinct.",
      "prompt": "Why can AC current differ in phase from its voltage?",
      "answer": "Energy storage in inductance and capacitance changes the phase relationship."
     }
    ]
   },
   {
    "id": "electricity-m3",
    "level": 2,
    "title": "Conductive, magnetic and insulating materials",
    "lessons": [
     {
      "id": "electricity-l4",
      "level": 2,
      "title": "Conductive, magnetic and insulating materials",
      "text": "Winding conductors commonly use copper or aluminum; magnetic cores use engineered ferromagnetic materials; insulation may use ceramics, paper systems, glass or polymers. Material qualification considers conductivity, dielectric strength, temperature, environmental compatibility and mechanical integrity. A conductor and insulator fulfill opposite electrical functions but must mechanically coexist in assemblies.",
      "prompt": "Why may a laminated magnetic core reduce certain electrical losses?",
      "answer": "Insulated layers reduce circulation of induced currents within the core."
     }
    ]
   },
   {
    "id": "electricity-m4",
    "level": 3,
    "title": "Manufacturing electrical machines",
    "lessons": [
     {
      "id": "electricity-l5",
      "level": 3,
      "title": "Manufacturing electrical machines",
      "text": "Generators and motors combine wound conductors, magnetic components, structural housings, bearings and rotating hardware. Manufacturing includes forming, winding, insulation, assembly, alignment and verification. The rotor is the moving assembly; the stator is stationary. Factory and field acceptance are documented technical activities performed by qualified personnel.",
      "prompt": "Why is a rotating machine not specified by output power alone?",
      "answer": "Mechanical fit, electrical characteristics, duty, thermal behavior and qualification also matter."
     }
    ]
   },
   {
    "id": "electricity-m5",
    "level": 4,
    "title": "Turbines, generators, rotors, stators and bearings",
    "lessons": [
     {
      "id": "electricity-l6",
      "level": 4,
      "title": "Turbines, generators, rotors, stators and bearings",
      "text": "Turbines convert energy in a moving or expanding fluid into mechanical rotation, while a generator induces voltage through changing magnetic flux. Bearings support the shaft's motion and transmit loads; windings establish or receive electromagnetic fields. Different prime movers may drive generators using the same induction principle. Mechanical and electrical efficiency determine useful delivered energy.",
      "prompt": "A classroom shaft delivers 100 W and a generator outputs 82 W. Calculate efficiency.",
      "answer": "82%. The difference is converted to other forms, principally heat."
     }
    ]
   },
   {
    "id": "electricity-m6",
    "level": 4,
    "title": "Transformers, cores and windings",
    "lessons": [
     {
      "id": "electricity-l7",
      "level": 4,
      "title": "Transformers, cores and windings",
      "text": "Alternating current in a primary winding creates changing magnetic flux linking a secondary winding. In an ideal transformer, voltage ratio equals turns ratio; current changes inversely at equal transferred power. Step-up increases voltage; step-down reduces it. An ideal transformer transfers energy without creating it. Insulation and core design support separation and efficient coupling.",
      "prompt": "A 6 V AC teaching winding has a 1:2 primary-to-secondary turns ratio. Find ideal secondary voltage.",
      "answer": "12 V; real losses reduce actual performance."
     }
    ]
   },
   {
    "id": "electricity-m7",
    "level": 4,
    "title": "Switchgear, breakers, relays and meters",
    "lessons": [
     {
      "id": "electricity-l8",
      "level": 4,
      "title": "Switchgear, breakers, relays and meters",
      "text": "Switchgear refers broadly to equipment for electrical switching, measurement and protection. A circuit breaker interrupts current within an engineered rating; a protective relay evaluates measured conditions against an approved protection function; a meter quantifies electrical variables. These devices differ from ordinary switches by their specified functions and qualified assurance. No real switching procedure is taught here.",
      "prompt": "What distinguishes the relay from the breaker?",
      "answer": "The relay evaluates measured conditions; the breaker performs the rated interruption."
     }
    ]
   },
   {
    "id": "electricity-m8",
    "level": 4,
    "title": "Power electronics, motors, capacitors and batteries",
    "lessons": [
     {
      "id": "electricity-l9",
      "level": 4,
      "title": "Power electronics, motors, capacitors and batteries",
      "text": "A rectifier converts AC to DC; an inverter creates controlled AC from a DC source. Semiconductor switching and energy-storage elements support power conversion. A motor uses electromagnetic interaction to produce torque. A battery converts stored chemical energy into electrical output; a capacitor stores energy in an electric field. Ratings depend on the intended application.",
      "prompt": "Why does an inverter not generate energy from nothing?",
      "answer": "It changes electrical form using supplied input energy, with losses."
     }
    ]
   },
   {
    "id": "electricity-m9",
    "level": 5,
    "title": "Coal-fired generation: thermal conversion",
    "lessons": [
     {
      "id": "electricity-l10",
      "level": 5,
      "title": "Coal-fired generation: thermal conversion",
      "text": "Combustion of coal provides heat for thermal power generation. A steam cycle converts some thermal energy into turbine shaft work, and the generator converts that work to electricity. A boiler transfers heat to the working fluid, while condensation and cooling remove rejected heat. Environmental controls, fuel quality and efficiency are part of the engineering and commercial context.",
      "prompt": "Why must a thermal power plant reject heat?",
      "answer": "Thermodynamic cycles cannot convert all supplied heat to useful work."
     }
    ]
   },
   {
    "id": "electricity-m10",
    "level": 5,
    "title": "Natural gas generation",
    "lessons": [
     {
      "id": "electricity-l11",
      "level": 5,
      "title": "Natural gas generation",
      "text": "A gas turbine converts energy from hot expanding gas into rotating shaft work. Air handling, combustion, turbine expansion and mechanical coupling are broad functional categories. Gas composition and ambient conditions affect equipment performance. A generator produces electrical output; approved controls and environmental monitoring support operation.",
      "prompt": "Which conversion happens in a generator rather than a turbine?",
      "answer": "Mechanical shaft energy becomes electrical energy through induction."
     }
    ]
   },
   {
    "id": "electricity-m11",
    "level": 5,
    "title": "Combined-cycle generation",
    "lessons": [
     {
      "id": "electricity-l12",
      "level": 5,
      "title": "Combined-cycle generation",
      "text": "Combined-cycle generation uses more than one thermodynamic cycle. Useful thermal energy remaining from the gas turbine can support a steam cycle, increasing total useful output for a given fuel input. The equipment differs from a simple-cycle machine because heat recovery and a second cycle are included. Actual efficiency depends on the engineered design and conditions.",
      "prompt": "Why might a combined cycle achieve higher fuel-to-electric efficiency?",
      "answer": "It makes additional useful work from heat that would otherwise be rejected."
     }
    ]
   },
   {
    "id": "electricity-m12",
    "level": 5,
    "title": "Nuclear energy fundamentals",
    "lessons": [
     {
      "id": "electricity-l13",
      "level": 5,
      "title": "Nuclear energy fundamentals",
      "text": "Nuclear energy comes from changes in the binding energy of atomic nuclei. Civilian nuclear power plants use controlled fission to provide thermal energy for electricity generation. Radioactive materials, containment and radiation protection are specialized regulated disciplines. The familiar downstream thermal and electrical energy concepts remain applicable; reactor operation requires licensed training.",
      "prompt": "Does a steam turbine require a particular heat source to perform conversion?",
      "answer": "No. Its general role is converting fluid energy into mechanical rotation."
     }
    ]
   },
   {
    "id": "electricity-m13",
    "level": 5,
    "title": "Hydroelectric generation",
    "lessons": [
     {
      "id": "electricity-l14",
      "level": 5,
      "title": "Hydroelectric generation",
      "text": "Water at elevation possesses gravitational potential energy. A hydraulic turbine converts moving-water energy into rotation and a generator converts rotation into electricity. Hydrology and civil engineering influence the broader service. Output varies with engineered conditions and water availability. Water management includes environmental and community obligations.",
      "prompt": "A classroom water sample loses 100 J of gravitational energy and yields 70 J of useful work. Efficiency?",
      "answer": "70%, using the specified input and useful output."
     }
    ]
   },
   {
    "id": "electricity-m14",
    "level": 5,
    "title": "Wind generation",
    "lessons": [
     {
      "id": "electricity-l15",
      "level": 5,
      "title": "Wind generation",
      "text": "A rotor interacts with moving air through aerodynamic forces, converting part of wind energy into torque. A generator supplies electrical output, using a gearbox or alternative direct-drive design depending on technology. Blade materials balance low mass, stiffness and fatigue resistance. Power varies with environmental conditions and design; comparisons require equivalent measurements.",
      "prompt": "Why are blade geometry and materials both important?",
      "answer": "Geometry affects aerodynamic force; materials affect structural response, mass and durability."
     }
    ]
   },
   {
    "id": "electricity-m15",
    "level": 5,
    "title": "Solar photovoltaic generation",
    "lessons": [
     {
      "id": "electricity-l16",
      "level": 5,
      "title": "Solar photovoltaic generation",
      "text": "Photovoltaic cells absorb light and produce an electrical potential through semiconductor behavior. Cells form modules, and electrical conversion electronics adapt their output for the intended service. Temperature, irradiance, module design and shading affect measured output. Solar thermal generation uses a different conversion principle.",
      "prompt": "What distinguishes photovoltaics from a thermal generator?",
      "answer": "A PV cell directly converts incident light into electrical energy through semiconductor physics."
     }
    ]
   },
   {
    "id": "electricity-m16",
    "level": 5,
    "title": "Geothermal generation",
    "lessons": [
     {
      "id": "electricity-l17",
      "level": 5,
      "title": "Geothermal generation",
      "text": "Geothermal energy uses heat from the Earth. Some systems use geothermal heat directly; others use a working-fluid cycle to generate electricity. Geological conditions, thermal exchange, fluid chemistry and long-term resource management affect the engineering choice. The heat source differs from combustion, but thermodynamic limits still apply.",
      "prompt": "Why is knowledge of fluid chemistry relevant?",
      "answer": "Material compatibility, deposits and corrosion influence engineering selection and stewardship."
     }
    ]
   },
   {
    "id": "electricity-m17",
    "level": 5,
    "title": "Biomass generation",
    "lessons": [
     {
      "id": "electricity-l18",
      "level": 5,
      "title": "Biomass generation",
      "text": "Biomass includes organic material that can serve as energy feedstock; different technologies convert its chemical energy into useful heat or power. Moisture, composition and sustainable sourcing influence value and environmental accounting. A thermal cycle or other conversion technology provides power depending on the process.",
      "prompt": "Why compare energy output on a stated feedstock basis?",
      "answer": "Moisture and composition change useful energy per unit of mass."
     }
    ]
   },
   {
    "id": "electricity-m18",
    "level": 5,
    "title": "Battery energy storage and energy balance",
    "lessons": [
     {
      "id": "electricity-l19",
      "level": 5,
      "title": "Battery energy storage and energy balance",
      "text": "Batteries store chemical free energy and can release it as electrical work. Power rates and energy capacity describe different properties; a higher power rating does not necessarily mean greater stored energy. Cycling changes materials over time. Integrated management, qualification and approved disposal support lifecycle stewardship.",
      "prompt": "A laboratory battery model delivers 2 Wh from 2.5 Wh supplied. Round-trip efficiency?",
      "answer": "80%. This is a simplified demonstration, not a facility specification."
     }
    ]
   },
   {
    "id": "electricity-m19",
    "level": 6,
    "title": "Power delivery and construction overview",
    "lessons": [
     {
      "id": "electricity-l20",
      "level": 6,
      "title": "Power delivery and construction overview",
      "text": "Generation produces electrical energy, transmission conveys energy over wider areas, distribution provides regional and local delivery, and customer equipment receives the service. Changing voltage with transformers can reduce resistive transfer losses for a fixed ideal power. Conductors carry current, insulators support separation, and switching and metering have distinct functions. Construction follows approved design and acceptance.",
      "prompt": "For fixed ideal power, what happens to current when voltage increases?",
      "answer": "Current decreases, because P = VI in the ideal model."
     }
    ]
   },
   {
    "id": "electricity-m20",
    "level": 7,
    "title": "Consumer energy, metering and power quality",
    "lessons": [
     {
      "id": "electricity-l21",
      "level": 7,
      "title": "Consumer energy, metering and power quality",
      "text": "An energy meter accumulates consumption over time; a power meter describes rate. Residential, commercial and industrial users have different service requirements and load profiles. Power quality concerns voltage, waveform and frequency characteristics evaluated against applicable requirements. Qualified engineers determine compatibility and performance from validated records.",
      "prompt": "A 0.2 kW practice device runs for 5 hours. How much energy?",
      "answer": "1 kWh, because energy equals power multiplied by time: 0.2 kW × 5 h."
     }
    ]
   },
   {
    "id": "electricity-m21",
    "level": 8,
    "title": "Electrical degradation and maintenance",
    "lessons": [
     {
      "id": "electricity-l22",
      "level": 8,
      "title": "Electrical degradation and maintenance",
      "text": "Thermal, mechanical and environmental stresses affect insulation, bearings, conductors and other assemblies. Qualified personnel use approved inspection and condition evidence to determine servicing needs. Acceptance after authorized work verifies performance against the appropriate specification. Do not infer equipment health from a single uncontrolled reading.",
      "prompt": "Why must post-maintenance verification be documented?",
      "answer": "It establishes whether specified function has been confirmed before qualified acceptance."
     }
    ]
   },
   {
    "id": "electricity-m22",
    "level": 9,
    "title": "Electricity market economics and asset budgeting",
    "lessons": [
     {
      "id": "electricity-l23",
      "level": 9,
      "title": "Electricity market economics and asset budgeting",
      "text": "Electricity requires capital equipment, energy resources, personnel, maintenance and network stewardship. Commercial terms may distinguish energy, capacity and other services. Cost analyses must use a defined boundary and time horizon. Procurement estimates depend on approved equipment specifications and qualified supplier quotations, not generic component prices.",
      "prompt": "Why is comparing energy prices alone insufficient for lifecycle appraisal?",
      "answer": "It can omit acquisition, integration, maintenance, losses and other relevant costs."
     }
    ]
   },
   {
    "id": "electricity-m23",
    "level": 10,
    "title": "Reliability and service restoration assurance",
    "lessons": [
     {
      "id": "electricity-l24",
      "level": 10,
      "title": "Reliability and service restoration assurance",
      "text": "Service reliability and restoration measures describe performance against agreed criteria. Weather, ordinary equipment degradation and unforeseen events can interrupt service. Operators and executive teams use authorized records, exercise findings and regulated procedures to verify continuity capability. A lesson cannot predict actual recovery performance from an equipment label.",
      "prompt": "What is needed before declaring a service restored?",
      "answer": "A defined service criterion and verified evidence that the criterion is met."
     }
    ]
   },
   {
    "id": "electricity-m24",
    "level": 11,
    "title": "Industry management, workforce and regulation",
    "lessons": [
     {
      "id": "electricity-l25",
      "level": 11,
      "title": "Industry management, workforce and regulation",
      "text": "The electricity industry includes generators, utilities, equipment suppliers, distributors and regulatory institutions. Exact roles depend on jurisdiction and market arrangements. Professional management coordinates investment, competent workforce, contracts, environmental obligations and consumer service. Compliance requires checking current applicable requirements.",
      "prompt": "Why must an executive distinguish an equipment supplier from a utility operator?",
      "answer": "Their obligations, decision authority and service responsibilities differ."
     }
    ]
   },
   {
    "id": "electricity-m25",
    "level": 12,
    "title": "Power system engineering, load and renewable integration",
    "lessons": [
     {
      "id": "electricity-l26",
      "level": 12,
      "title": "Power system engineering, load and renewable integration",
      "text": "Power system engineers evaluate energy balance, electrical behavior, load forecasts, equipment suitability and quality. Variable generation and changing consumption create planning questions that require measured data, models and approved assumptions. Frequency and voltage reflect system behavior, but meaningful assessment requires authorized engineering context. Compare broad technologies using equivalent boundaries.",
      "prompt": "Why should a load forecast include uncertainty and a defined time horizon?",
      "answer": "Forecasts support decisions under uncertain demand and must not be treated as exact future measurements."
     }
    ]
   }
  ]
 },
 {
  "id": "oil",
  "title": "Oil & gas infrastructure",
  "short": "Oil & gas",
  "sub": "Hydrocarbon science, processing and commercial delivery",
  "count": 20,
  "lab": "flow",
  "metric": "Production and distribution continuity · supply reliability",
  "sources": [
   [
    "EIA · Natural gas explained",
    "https://www.eia.gov/energyexplained/natural-gas/"
   ],
   [
    "EIA · Refining crude oil",
    "https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil-the-refining-process.php"
   ],
   [
    "OpenStax · Thermodynamics and fluid mechanics",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "reading": [
   [
    "Energy Infrastructure Protection and Homeland Security",
    "Process safety and regulatory context"
   ]
  ],
  "modules": [
   {
    "id": "oil-m1",
    "level": 1,
    "title": "Petroleum geology and hydrocarbon formation · Hydrocarbon chemistry and phase behavior",
    "lessons": [
     {
      "id": "oil-l1",
      "level": 1,
      "title": "Petroleum geology and hydrocarbon formation",
      "text": "Organic material can be transformed during geological burial into hydrocarbons. Porosity is the fraction of void space in a rock; permeability concerns the ability of fluid to move through connected pores. A reservoir is a geological body rather than a manufactured tank. Geologists use evidence and uncertainty to characterize commercial resources.",
      "prompt": "Can high porosity guarantee high permeability?",
      "answer": "No. Void spaces must be sufficiently connected to permit flow."
     },
     {
      "id": "oil-l2",
      "level": 1,
      "title": "Hydrocarbon chemistry and phase behavior",
      "text": "Hydrocarbon molecules contain carbon and hydrogen, but natural mixtures include many other constituents. Composition affects density, volatility and viscosity. Pressure and temperature influence phase equilibrium. Liquid and gas can coexist; the proportions depend on thermodynamic conditions. A product specification defines relevant properties, not just a name.",
      "prompt": "Why is crude oil not a pure chemical?",
      "answer": "It is a mixture of numerous molecular species and other constituents."
     }
    ]
   },
   {
    "id": "oil-m2",
    "level": 1,
    "title": "Fluid pressure, viscosity and gas laws",
    "lessons": [
     {
      "id": "oil-l3",
      "level": 1,
      "title": "Fluid pressure, viscosity and gas laws",
      "text": "Pressure is force per area, and viscosity characterizes resistance to deformation in flowing fluid. Gases are appreciably compressible, while many liquids can be approximated as incompressible under ordinary engineering conditions. Ideal-gas concepts relate pressure, volume, temperature and amount; departures require appropriate property models.",
      "prompt": "Why do pumps and compressors differ?",
      "answer": "Liquid transportation and gas compression impose different fluid-property and energy requirements."
     }
    ]
   },
   {
    "id": "oil-m3",
    "level": 1,
    "title": "Heat and mass transfer",
    "lessons": [
     {
      "id": "oil-l4",
      "level": 1,
      "title": "Heat and mass transfer",
      "text": "A heat exchanger transfers thermal energy between media, often through a separating wall. Mass transfer concerns movement of constituents driven by concentration or chemical-potential differences. Distillation and other separation concepts rely on differences in physical or chemical properties. Equipment performance is assessed from clearly bounded mass and energy balances.",
      "prompt": "Does heat exchange automatically imply material mixing?",
      "answer": "No. Energy can pass through a barrier while fluids remain separate."
     }
    ]
   },
   {
    "id": "oil-m4",
    "level": 2,
    "title": "Materials, coatings and compatibility",
    "lessons": [
     {
      "id": "oil-l5",
      "level": 2,
      "title": "Materials, coatings and compatibility",
      "text": "Industrial fluid systems use engineered metals, alloys, polymers, seals and protective coatings. A suitable material depends on pressure, temperature, fluid composition, mechanical loads, environmental exposure and approved standards. Corrosion is a chemical or electrochemical process; material loss and changes may require qualified evaluation.",
      "prompt": "Why can a material suitable for one liquid be unsuitable for another?",
      "answer": "Chemical compatibility and the resulting degradation behavior may differ."
     }
    ]
   },
   {
    "id": "oil-m5",
    "level": 3,
    "title": "Fabrication and quality assurance",
    "lessons": [
     {
      "id": "oil-l6",
      "level": 3,
      "title": "Fabrication and quality assurance",
      "text": "Manufacturing fluid-handling hardware involves forming, joining, machining and inspection. Pressure-containing equipment is manufactured and accepted against applicable engineered requirements. Dimensional, material and documented quality records matter. Welding joins materials, but sound joints require qualified processes and acceptance; visual appearance is insufficient evidence.",
      "prompt": "What separates a fabricated item from a qualified product?",
      "answer": "Verification that material, construction and performance meet the approved specification."
     }
    ]
   },
   {
    "id": "oil-m6",
    "level": 4,
    "title": "Exploration and drilling machinery",
    "lessons": [
     {
      "id": "oil-l7",
      "level": 4,
      "title": "Exploration and drilling machinery",
      "text": "Exploration establishes geological evidence and project uncertainty. A drilling rig is a class of equipment that creates an opening in earth materials for authorized engineering purposes. Hoisting, rotation, circulation and measurement are broad machine functions. Drilling requires specialist geological, engineering, environmental and safety oversight.",
      "prompt": "Why is a rig described as a system rather than a single motor?",
      "answer": "It combines distinct mechanical, fluid and measurement functions."
     }
    ]
   },
   {
    "id": "oil-m7",
    "level": 4,
    "title": "Pumps, compressors, motors and seals",
    "lessons": [
     {
      "id": "oil-l8",
      "level": 4,
      "title": "Pumps, compressors, motors and seals",
      "text": "Pumps transfer mechanical energy to liquids; compressors raise gas pressure. Motors or other prime movers supply shaft power. Bearings support rotation while seals manage containment at interfaces. Flow, pressure, energy consumption and approved specialty ratings characterize equipment. Different machine types suit different media and duty.",
      "prompt": "A bench pump uses 100 J and delivers 68 J of useful fluid work. Efficiency?",
      "answer": "68%, because useful fluid work divided by input work is 68/100."
     }
    ]
   },
   {
    "id": "oil-m8",
    "level": 4,
    "title": "Valves, pipes, fittings and flow measurement",
    "lessons": [
     {
      "id": "oil-l9",
      "level": 4,
      "title": "Valves, pipes, fittings and flow measurement",
      "text": "Pipes and fittings provide containment and convey fluid. A valve controls or isolates flow within its engineered range. A flow meter estimates quantity passing a boundary per unit time. Selection involves compatible materials, mechanical requirements, calibration and uncertainty. Real construction and operation use approved design documents.",
      "prompt": "How does a pressure reading differ from a volume flow reading?",
      "answer": "Pressure is force per area; volume flow is volume per time."
     }
    ]
   },
   {
    "id": "oil-m9",
    "level": 4,
    "title": "Vessels, separators, heat exchangers and boilers",
    "lessons": [
     {
      "id": "oil-l10",
      "level": 4,
      "title": "Vessels, separators, heat exchangers and boilers",
      "text": "A pressure vessel provides an engineered containment boundary. A separator supports division of phases or constituents; a heat exchanger transfers energy without necessarily mixing media. A boiler transfers heat to a working fluid. These distinct functions may appear in multiple industries.",
      "prompt": "Which equipment transfers energy across a separating surface?",
      "answer": "A heat exchanger."
     }
    ]
   },
   {
    "id": "oil-m10",
    "level": 5,
    "title": "Crude oil and natural gas production",
    "lessons": [
     {
      "id": "oil-l11",
      "level": 5,
      "title": "Crude oil and natural gas production",
      "text": "Production brings resource material into commercial processing under engineered and regulatory requirements. Mixed streams may require separation and quality management before shipment. Measurement distinguishes gas, liquid and other constituents. Resource economics depends on the full authorized production context and environmental responsibilities.",
      "prompt": "Why report composition as well as total volume of a mixed sample?",
      "answer": "Different constituents have different properties and qualified commercial value."
     }
    ]
   },
   {
    "id": "oil-m11",
    "level": 5,
    "title": "Refining and distillation",
    "lessons": [
     {
      "id": "oil-l12",
      "level": 5,
      "title": "Refining and distillation",
      "text": "Refining processes separate and transform crude oil into products meeting commercial specifications. Distillation relies on differing volatility of constituents, creating vapor and liquid streams with different compositions. Conversion processes change molecules; blending adjusts product composition. Product testing checks specification. This is a conceptual process science lesson, not an operating recipe.",
      "prompt": "How does physical separation differ from chemical conversion?",
      "answer": "Physical separation redistributes constituents; chemical conversion changes molecular identities."
     }
    ]
   },
   {
    "id": "oil-m12",
    "level": 5,
    "title": "Petrochemicals and liquefied natural gas",
    "lessons": [
     {
      "id": "oil-l13",
      "level": 5,
      "title": "Petrochemicals and liquefied natural gas",
      "text": "Hydrocarbon feedstocks can become chemical intermediates and polymers. Liquefied natural gas is a cryogenic form of natural gas; changing phase permits different commercial transport and storage approaches. Heat transfer, fluid properties and materials compatibility underpin engineering decisions. Qualified acceptance and environmental requirements shape commercial deployment.",
      "prompt": "Why must cryogenic material selection consider more than room-temperature strength?",
      "answer": "Material behavior changes with temperature."
     }
    ]
   },
   {
    "id": "oil-m13",
    "level": 5,
    "title": "Product storage and commercial delivery",
    "lessons": [
     {
      "id": "oil-l14",
      "level": 5,
      "title": "Product storage and commercial delivery",
      "text": "Tanks and containers provide material containment; pipelines, ships, rail and trucks are transport modes with different capacities and commercial conditions. Distribution is a service involving documentation, quantity measurement, qualified receiving and contractual arrangements. Industrial buyers and retail users have different product requirements.",
      "prompt": "Why is delivered product quality part of logistics performance?",
      "answer": "A shipment must conform to its contractual specification, not simply arrive."
     }
    ]
   },
   {
    "id": "oil-m14",
    "level": 6,
    "title": "Construction and commissioning",
    "lessons": [
     {
      "id": "oil-l15",
      "level": 6,
      "title": "Construction and commissioning",
      "text": "Industrial projects define process requirements, approved material specifications, fabrication, construction and verified acceptance. Quality records document authorized inspections and commissioning. Civil works, mechanical equipment and measurement systems have distinct responsibilities. Changes require qualified review and appropriate documentation.",
      "prompt": "Why is mechanical completion not equivalent to accepted operation?",
      "answer": "Functional and safety acceptance evidence remains necessary."
     }
    ]
   },
   {
    "id": "oil-m15",
    "level": 7,
    "title": "Operations, measurement and quality control",
    "lessons": [
     {
      "id": "oil-l16",
      "level": 7,
      "title": "Operations, measurement and quality control",
      "text": "Operators observe process and product measurements, using validated instruments and approved procedures. Product quality testing relates measured chemical or physical properties to agreed requirements. Mass balance can help interpret routine results when measurement boundaries and uncertainty are stated. Qualified interpretation avoids unsupported conclusions.",
      "prompt": "A teaching sample enters at 20 kg and two recovered products total 19.5 kg. What should you investigate?",
      "answer": "Measurement uncertainty, unaccounted material or accumulation before concluding a specific cause."
     }
    ]
   },
   {
    "id": "oil-m16",
    "level": 8,
    "title": "Corrosion and mechanical integrity",
    "lessons": [
     {
      "id": "oil-l17",
      "level": 8,
      "title": "Corrosion and mechanical integrity",
      "text": "Corrosion, fatigue, abrasion and thermal changes are general degradation mechanisms. Mechanical integrity programmes use engineering specifications, documented condition evidence and qualified service. Maintenance decisions consider approved procedures and safety acceptance. Equipment modification requires authorized design review.",
      "prompt": "Why can't a single photograph establish a vessel's remaining service life?",
      "answer": "Material condition, inspection evidence, operating history and engineering analysis are needed."
     }
    ]
   },
   {
    "id": "oil-m17",
    "level": 9,
    "title": "Commodity economics and lifecycle costs",
    "lessons": [
     {
      "id": "oil-l18",
      "level": 9,
      "title": "Commodity economics and lifecycle costs",
      "text": "Commercial oil and gas value depends on product quality, quantity, contracts, market conditions and transportation. A lifecycle cost boundary separates capital, operating, maintenance and end-of-life expenses. Procurement planning uses qualified specifications and supplier commitments. Avoid treating generalized delivery times as project estimates.",
      "prompt": "What costs should be added to acquisition price in a lifecycle comparison?",
      "answer": "Installation, integration, energy, labor, maintenance and disposal where applicable."
     }
    ]
   },
   {
    "id": "oil-m18",
    "level": 10,
    "title": "Process safety and supply continuity",
    "lessons": [
     {
      "id": "oil-l19",
      "level": 10,
      "title": "Process safety and supply continuity",
      "text": "Industrial safety combines competent people, engineered containment, qualified procedures and verified protective assurance. Natural events, routine failures and commercial disruption can affect supply. Recovery and continuity plans are validated through accountable exercises and actual service records rather than speculative interruption models.",
      "prompt": "What is the purpose of an after-action review?",
      "answer": "Identify evidence-based lessons, owners and follow-up improvements."
     }
    ]
   },
   {
    "id": "oil-m19",
    "level": 11,
    "title": "Industry governance and environmental management",
    "lessons": [
     {
      "id": "oil-l20",
      "level": 11,
      "title": "Industry governance and environmental management",
      "text": "The industry includes exploration, production, processing, transportation, distribution, regulators and customers. Environmental and occupational obligations vary by jurisdiction and activity. Managers coordinate commercial quality, qualified workforce, procurement and evidence of compliance. Current regulatory requirements must be verified locally.",
      "prompt": "Why distinguish an environmental monitoring measure from a production KPI?",
      "answer": "They answer different management and assurance questions."
     }
    ]
   },
   {
    "id": "oil-m20",
    "level": 12,
    "title": "Process engineering and advanced evaluation",
    "lessons": [
     {
      "id": "oil-l21",
      "level": 12,
      "title": "Process engineering and advanced evaluation",
      "text": "Process engineering combines mass balances, energy balances, transport properties, measurement and equipment selection. A model represents a defined abstraction that must be verified against appropriate evidence. Evaluate alternative fictional teaching processes using comparable output and explicit assumptions without treating textbook calculations as real plant design.",
      "prompt": "Why must models identify system boundaries?",
      "answer": "Results depend on what flows and storage are included."
     }
    ]
   }
  ]
 },
 {
  "id": "water",
  "title": "Water & wastewater",
  "short": "Water",
  "sub": "Hydrology, treatment, hydraulics and quality assurance",
  "count": 16,
  "lab": "filter",
  "metric": "Public safety and service availability · continuity exercise performance",
  "sources": [
   [
    "EPA · How your water system works",
    "https://www.epa.gov/ground-water-and-drinking-water/how-does-your-water-system-work-text-only"
   ],
   [
    "EPA · Water technical assistance",
    "https://www.epa.gov/system/files/documents/2023-06/2.1%20-%20Water%20Technical%20Assistance_508.pdf"
   ],
   [
    "OpenStax · Fluid mechanics",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "reading": [
   [
    "Risk Assessment for Water Infrastructure Safety and Security",
    "Risk and resilience management (section 7.2.6 in supplied TOC)"
   ]
  ],
  "modules": [
   {
    "id": "water-m1",
    "level": 1,
    "title": "Hydrology and hydrogeology · Water chemistry, microbiology and quality",
    "lessons": [
     {
      "id": "water-l1",
      "level": 1,
      "title": "Hydrology and hydrogeology",
      "text": "Hydrology studies water movement and storage at and above the Earth's surface. Hydrogeology studies groundwater in soils and rocks. Precipitation, infiltration, runoff, evaporation and storage interact. Surface waters and aquifers have different physical and quality characteristics; qualified source assessments guide management.",
      "prompt": "Why does rainfall not equal available groundwater recharge?",
      "answer": "Some water evaporates, runs off, is stored or follows other pathways."
     },
     {
      "id": "water-l2",
      "level": 1,
      "title": "Water chemistry, microbiology and quality",
      "text": "Suspended material, dissolved substances and microorganisms affect water characteristics differently. Turbidity is an optical property; pH is a logarithmic measure related to hydrogen-ion activity; conductivity reflects ionic conduction. Clear appearance does not establish safety. Public-health decisions rely on accredited testing against current requirements.",
      "prompt": "Can one turbidity measurement establish potability?",
      "answer": "No. Water safety requires the applicable suite of validated tests."
     }
    ]
   },
   {
    "id": "water-m2",
    "level": 1,
    "title": "Hydraulic pressure and flow",
    "lessons": [
     {
      "id": "water-l3",
      "level": 1,
      "title": "Hydraulic pressure and flow",
      "text": "Fluid pressure describes force per area, while flow describes volume passing per unit time. The hydrostatic pressure increment relates to density, gravity and depth. Pumps add useful mechanical energy, and energy dissipates through friction. Continuity equations relate flow and cross-sectional area in ideal steady flow.",
      "prompt": "A classroom vessel fills 2 L in 40 s. Average flow?",
      "answer": "0.05 L/s, because average volumetric flow equals volume divided by elapsed time: 2/40."
     }
    ]
   },
   {
    "id": "water-m3",
    "level": 2,
    "title": "Materials for water and civil works",
    "lessons": [
     {
      "id": "water-l4",
      "level": 2,
      "title": "Materials for water and civil works",
      "text": "Distribution and treatment hardware may use compatible metals, concrete, engineered plastics, elastomers and ceramics. Material selection considers mechanical properties, expected environment, chemical compatibility and accepted water-contact requirements. Different materials have different joining methods and service characteristics.",
      "prompt": "Why is chemical compatibility important in a water-contact material?",
      "answer": "Interactions can affect material condition and water quality."
     }
    ]
   },
   {
    "id": "water-m4",
    "level": 3,
    "title": "Manufacturing pipes, pumps and filters",
    "lessons": [
     {
      "id": "water-l5",
      "level": 3,
      "title": "Manufacturing pipes, pumps and filters",
      "text": "Pipes are formed to specified dimensions; pump components are manufactured and assembled to mechanical and hydraulic requirements. Filter media and membranes are manufactured for defined separation properties. Quality assurance tests dimensional, material and functional characteristics before qualified acceptance.",
      "prompt": "Why do two filters with the same outside dimensions differ?",
      "answer": "Their media properties, rated performance and quality qualification can differ."
     }
    ]
   },
   {
    "id": "water-m5",
    "level": 4,
    "title": "Centrifugal and submersible pumps, motors and valves",
    "lessons": [
     {
      "id": "water-l6",
      "level": 4,
      "title": "Centrifugal and submersible pumps, motors and valves",
      "text": "A centrifugal pump transfers energy through a rotating impeller; a submersible pump is designed for a specified submerged service. Electric motors provide torque. Valves manage flow or isolation, while pipes maintain fluid containment. Actual designs and maintenance require approved documentation.",
      "prompt": "Does a submersible designation identify a single hydraulic principle?",
      "answer": "No; it describes an installation/service characteristic."
     }
    ]
   },
   {
    "id": "water-m6",
    "level": 4,
    "title": "Screens, filters, membranes and clarifiers",
    "lessons": [
     {
      "id": "water-l7",
      "level": 4,
      "title": "Screens, filters, membranes and clarifiers",
      "text": "Screens remove larger suspended matter by size. Filters retain particles through media; membrane separation exploits selective transport; clarifiers support settling of suspended solids under engineered conditions. These methods address different physical properties and do not automatically remove all contaminants.",
      "prompt": "Which technique primarily exploits settling by density difference?",
      "answer": "Clarification or sedimentation."
     }
    ]
   },
   {
    "id": "water-m7",
    "level": 4,
    "title": "Aeration, vessels and quality instruments",
    "lessons": [
     {
      "id": "water-l8",
      "level": 4,
      "title": "Aeration, vessels and quality instruments",
      "text": "Aeration promotes contact between gas and liquid; treatment vessels provide an appropriate engineered environment. Laboratory instruments measure defined chemical, physical or biological properties. Sampling procedure, calibration and uncertainty affect results. Water quality must be judged using the applicable accepted methods.",
      "prompt": "Why does a sensor require calibration and sample context?",
      "answer": "Its indicated value is an estimate whose validity depends on method and conditions."
     }
    ]
   },
   {
    "id": "water-m8",
    "level": 5,
    "title": "Drinking water service lifecycle",
    "lessons": [
     {
      "id": "water-l9",
      "level": 5,
      "title": "Drinking water service lifecycle",
      "text": "Public water service broadly combines source management, approved treatment, storage and delivery. Sedimentation, filtration and disinfection are distinct treatment principles; their suitability depends on raw water characteristics and regulatory requirements. Delivery supports residential, commercial and industrial uses. Real treatment is performed by qualified operators, not generic formulas.",
      "prompt": "Why distinguish filtration and disinfection?",
      "answer": "Filtration removes selected matter; disinfection reduces viable microorganisms through validated methods."
     }
    ]
   },
   {
    "id": "water-m9",
    "level": 5,
    "title": "Wastewater collection, biological treatment and recycling",
    "lessons": [
     {
      "id": "water-l10",
      "level": 5,
      "title": "Wastewater collection, biological treatment and recycling",
      "text": "Wastewater services gather used water and treat it before permitted discharge or reuse. Physical separation, biological metabolism and chemical treatment address different constituent categories; solids handling manages residual material. Recycling requires meeting the appropriate quality requirements for intended reuse. Treatment design and dosing are specialist responsibilities.",
      "prompt": "Why is reuse quality defined by intended application?",
      "answer": "Different uses have different health, environmental and performance requirements."
     }
    ]
   },
   {
    "id": "water-m10",
    "level": 6,
    "title": "Civil infrastructure design, construction and acceptance",
    "lessons": [
     {
      "id": "water-l11",
      "level": 6,
      "title": "Civil infrastructure design, construction and acceptance",
      "text": "Water projects involve civil structures, mechanical systems, measurements, material specifications and environmental approvals. Reservoirs and tanks provide volume; engineered pipelines provide containment and conveyance. Commissioning verifies approved requirements and quality before qualified service acceptance.",
      "prompt": "What evidence is needed beyond completion of civil construction?",
      "answer": "Approved testing, quality assurance and documented acceptance."
     }
    ]
   },
   {
    "id": "water-m11",
    "level": 7,
    "title": "Operations, water conservation and quality assurance",
    "lessons": [
     {
      "id": "water-l12",
      "level": 7,
      "title": "Operations, water conservation and quality assurance",
      "text": "Water utilities monitor service and quality through validated measurements and approved procedures. Water conservation compares actual use against defined baselines; apparent and real losses require validated accounting boundaries. Demand varies across customers and time. Public-health requirements govern quality decisions.",
      "prompt": "Why must two water-use comparisons employ the same boundary?",
      "answer": "Otherwise differences may reflect accounting scope rather than actual conservation."
     }
    ]
   },
   {
    "id": "water-m12",
    "level": 8,
    "title": "Asset stewardship and renewal",
    "lessons": [
     {
      "id": "water-l13",
      "level": 8,
      "title": "Asset stewardship and renewal",
      "text": "Metal corrosion, polymer aging, mechanical wear and civil degradation require competent assessment. Maintenance plans should be based on manufacturer guidance, approved engineering requirements and documented observations. Renewal includes procurement, safe installation and acceptance. An inspection finding is not by itself a structural diagnosis.",
      "prompt": "What should a visual inspector do with an unexplained condition?",
      "answer": "Record it reliably and refer it to appropriately qualified personnel."
     }
    ]
   },
   {
    "id": "water-m13",
    "level": 9,
    "title": "Utility economics and performance",
    "lessons": [
     {
      "id": "water-l14",
      "level": 9,
      "title": "Utility economics and performance",
      "text": "Utilities finance civil works, equipment, energy, treatment, laboratories, workforce and renewal. Lifecycle cost comparisons include acquisition, operation, maintenance and end-of-life costs. Cost estimates use approved project scopes and quotations. Service performance balances quantity, quality and affordability obligations.",
      "prompt": "Why is the cheapest purchase not necessarily cheapest to own?",
      "answer": "Operating energy, maintenance, consumables and renewal may dominate long-term cost."
     }
    ]
   },
   {
    "id": "water-m14",
    "level": 10,
    "title": "Public health, reliability and continuity",
    "lessons": [
     {
      "id": "water-l15",
      "level": 10,
      "title": "Public health, reliability and continuity",
      "text": "Natural hazards and routine equipment problems can interrupt service. Public-health assurance requires verified quality and availability, while continuity exercises examine accountable procedures, communication and recovery readiness. Decisions about return to service are made by qualified authorities using validated criteria.",
      "prompt": "Why is the restoration of flow not proof of safe drinking water?",
      "answer": "Quality must also meet applicable validated requirements."
     }
    ]
   },
   {
    "id": "water-m15",
    "level": 11,
    "title": "Environmental compliance and industry management",
    "lessons": [
     {
      "id": "water-l16",
      "level": 11,
      "title": "Environmental compliance and industry management",
      "text": "Water and wastewater providers serve communities under jurisdiction-specific health, environmental and commercial requirements. Operators, laboratories, engineers and management contribute different competencies. Stewardship includes training, responsible resource use, records and communication. Current obligations must be verified against authoritative rules.",
      "prompt": "Why should an executive understand who certifies quality?",
      "answer": "Decision authority and accountability must be clear."
     }
    ]
   },
   {
    "id": "water-m16",
    "level": 12,
    "title": "Advanced hydraulic and treatment reasoning",
    "lessons": [
     {
      "id": "water-l17",
      "level": 12,
      "title": "Advanced hydraulic and treatment reasoning",
      "text": "Engineering studies combine conservation equations, material properties, hydraulic estimates, chemistry and uncertainty. Laboratory demonstrations illustrate principles, but full-scale systems require approved data and design. Compare fictional classroom treatment options using quality objectives and environmental constraints rather than unverified assumptions.",
      "prompt": "What must be stated before comparing laboratory treatment performance?",
      "answer": "Feed properties, desired output, measurement methods, boundaries and conditions."
     }
    ]
   }
  ]
 },
 {
  "id": "maritime",
  "title": "Maritime transportation",
  "short": "Maritime",
  "sub": "Naval science, cargo, vessels and intermodal logistics",
  "count": 16,
  "lab": "buoyancy",
  "metric": "International supply continuity · logistics recovery performance",
  "sources": [
   [
    "IMO · Introduction to IMO",
    "https://www.imo.org/en/about/pages/default.aspx"
   ],
   [
    "IMO · Human element",
    "https://www.imo.org/en/ourwork/humanelement"
   ],
   [
    "OpenStax · Fluids and buoyancy",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "video": [
   "IMO · Ferry safety animated video",
   "https://www.imo.org/en/mediacentre/pages/whatsnew-1109.aspx"
  ],
  "reading": [
   [
    "Port Security Management, Second Edition",
    "Ch. 1 commercial context; Ch. 11 occupational safety and continuity planning"
   ]
  ],
  "modules": [
   {
    "id": "maritime-m1",
    "level": 1,
    "title": "Buoyancy and displacement",
    "lessons": [
     {
      "id": "maritime-l1",
      "level": 1,
      "title": "Buoyancy and displacement",
      "text": "A body immersed in water experiences an upward force equal to the weight of displaced fluid. A floating vessel reaches equilibrium when displaced water weight equals its total weight. Hull geometry and weight distribution affect behavior; naval architects separately evaluate stability. Buoyancy alone is not proof of safe loading.",
      "prompt": "A 3 kg floating laboratory model displaces water at a density near 1 kg/L. Volume displaced?",
      "answer": "Approximately 3 L."
     }
    ]
   },
   {
    "id": "maritime-m2",
    "level": 1,
    "title": "Hydrodynamics, resistance and propulsion",
    "lessons": [
     {
      "id": "maritime-l2",
      "level": 1,
      "title": "Hydrodynamics, resistance and propulsion",
      "text": "A moving hull interacts with water through pressure, friction and waves. Propulsion machinery transfers energy to surrounding water and creates thrust. A propeller changes fluid momentum, while a rudder changes hydrodynamic forces to influence direction. Actual vessel behavior depends on hull form, loading, conditions and engineering.",
      "prompt": "Why does a vessel require continuing power to maintain motion in real water?",
      "answer": "Fluid resistance dissipates energy."
     }
    ]
   },
   {
    "id": "maritime-m3",
    "level": 2,
    "title": "Marine structural materials and corrosion",
    "lessons": [
     {
      "id": "maritime-l3",
      "level": 2,
      "title": "Marine structural materials and corrosion",
      "text": "Ship structures commonly use engineering alloys; protective coatings and compatible materials support marine service. Saltwater exposure influences electrochemical corrosion. Fatigue results from repeated loading; material toughness and weld quality matter. Naval and marine engineers evaluate structural condition against approved requirements.",
      "prompt": "Are corrosion and fatigue the same physical phenomenon?",
      "answer": "No; corrosion is material-environment interaction, fatigue relates to repeated loading."
     }
    ]
   },
   {
    "id": "maritime-m4",
    "level": 3,
    "title": "Shipbuilding and machinery manufacture",
    "lessons": [
     {
      "id": "maritime-l4",
      "level": 3,
      "title": "Shipbuilding and machinery manufacture",
      "text": "Shipbuilding combines fabricated structural sections with machinery and outfitting. Joining, dimensional control and material records support conformity. Engines, shafts and other machinery are separately manufactured, installed and accepted through qualified testing. Vessel construction and classification are specialized regulated activities.",
      "prompt": "Why does fabrication completion not demonstrate seaworthiness?",
      "answer": "Qualified inspections, documented acceptance and applicable regulatory obligations remain."
     }
    ]
   },
   {
    "id": "maritime-m5",
    "level": 4,
    "title": "Marine diesel, propulsion shafts and gearboxes",
    "lessons": [
     {
      "id": "maritime-l5",
      "level": 4,
      "title": "Marine diesel, propulsion shafts and gearboxes",
      "text": "A marine diesel engine converts fuel energy into rotating shaft work; a transmission may adapt rotational speed and torque. Shafts transmit rotation, bearings support moving assemblies, propellers generate thrust and rudders generate steering forces. Motor and alternative-propulsion technologies apply different energy conversions.",
      "prompt": "What does a gearbox change while transferring mechanical energy?",
      "answer": "The relationship between rotational speed and torque, with losses."
     }
    ]
   },
   {
    "id": "maritime-m6",
    "level": 4,
    "title": "Pumps, ballast principles and vessel instruments",
    "lessons": [
     {
      "id": "maritime-l6",
      "level": 4,
      "title": "Pumps, ballast principles and vessel instruments",
      "text": "Pumps move liquid for different authorized services. Ballast affects vessel loading and requires approved professional management. Navigation instruments estimate motion, position or environmental information; their readings have uncertainty. Safe vessel operation requires trained crews and approved procedures, not conceptual lessons.",
      "prompt": "Why is a position display not enough to establish safe navigation?",
      "answer": "It does not replace validated context, environmental information and qualified judgment."
     }
    ]
   },
   {
    "id": "maritime-m7",
    "level": 4,
    "title": "Cranes, hoists, containers and mooring equipment",
    "lessons": [
     {
      "id": "maritime-l7",
      "level": 4,
      "title": "Cranes, hoists, containers and mooring equipment",
      "text": "Cranes and hoists move specified loads; lifting devices have engineered ratings and inspection obligations. Containers standardize cargo enclosure and handling interfaces. Mooring equipment assists authorized vessel restraint. Designs address mechanical load, material condition and qualified use.",
      "prompt": "Why does container standardization not imply a standardized cargo mass?",
      "answer": "The contents differ in density and loading."
     }
    ]
   },
   {
    "id": "maritime-m8",
    "level": 5,
    "title": "Vessel types and cargo systems",
    "lessons": [
     {
      "id": "maritime-l8",
      "level": 5,
      "title": "Vessel types and cargo systems",
      "text": "Container vessels move modular cargo; bulk carriers carry bulk commodities; tankers convey liquids; gas carriers use specialized containment; roll-on/roll-off vessels facilitate wheeled cargo; passenger vessels serve people. The cargo's characteristics determine broad engineering and commercial requirements.",
      "prompt": "What drives the choice between bulk and containerized shipment?",
      "answer": "Commodity characteristics, handling requirements, commercial terms and available services."
     }
    ]
   },
   {
    "id": "maritime-m9",
    "level": 5,
    "title": "Ports, terminals and intermodal logistics",
    "lessons": [
     {
      "id": "maritime-l9",
      "level": 5,
      "title": "Ports, terminals and intermodal logistics",
      "text": "A port connects maritime transportation to land logistics and commerce. Terminals provide handling, receiving and documentation services appropriate to cargo class. Rail, road and warehousing connect other commercial stages. A shipment's custody, quality and quantity must be traceable between authorized organizations.",
      "prompt": "Why is a port not merely a place where vessels stop?",
      "answer": "It coordinates cargo handling, documentation and transfers between transport modes."
     }
    ]
   },
   {
    "id": "maritime-m10",
    "level": 6,
    "title": "Port and vessel engineering project lifecycle",
    "lessons": [
     {
      "id": "maritime-l10",
      "level": 6,
      "title": "Port and vessel engineering project lifecycle",
      "text": "Marine construction covers design review, material qualification, civil and mechanical fabrication, inspection and acceptance. Quays, handling equipment and supporting facilities serve defined commercial functions. Actual loadings, installation and safe working procedures require qualified engineering and current requirements.",
      "prompt": "Why must construction acceptance include operating documentation?",
      "answer": "The owner needs verified requirements and approved service responsibilities."
     }
    ]
   },
   {
    "id": "maritime-m11",
    "level": 7,
    "title": "Commercial freight documentation and operations",
    "lessons": [
     {
      "id": "maritime-l11",
      "level": 7,
      "title": "Commercial freight documentation and operations",
      "text": "Freight operations reconcile booking, cargo, carrier and receiving documentation. Customs, insurance and contract responsibilities vary with shipment and jurisdiction. Freight capacity, mass, volume and delivery quality are different metrics. Records need consistent definitions and trusted sources.",
      "prompt": "Why might a shipment be commercially unsuccessful even if it arrives?",
      "answer": "Quantity, quality, contractual timing or documentation may not meet agreed terms."
     }
    ]
   },
   {
    "id": "maritime-m12",
    "level": 8,
    "title": "Vessel and port maintenance stewardship",
    "lessons": [
     {
      "id": "maritime-l12",
      "level": 8,
      "title": "Vessel and port maintenance stewardship",
      "text": "Marine fleets use qualified inspections and approved maintenance to manage wear, corrosion and fatigue. Coating maintenance, mechanical service and lifting equipment inspections require appropriate competence. Defects must be documented and evaluated under owner and regulatory procedures.",
      "prompt": "What is the difference between observing condition and certifying serviceability?",
      "answer": "Certification requires competent assessment against applicable criteria."
     }
    ]
   },
   {
    "id": "maritime-m13",
    "level": 9,
    "title": "Maritime economics and insurance",
    "lessons": [
     {
      "id": "maritime-l13",
      "level": 9,
      "title": "Maritime economics and insurance",
      "text": "Freight costs reflect carrier, cargo, contract, market, handling, fuel, labor and insurance. Commercial decisions compare delivered cost over a defined boundary. Vessel and port equipment budgets require actual specifications and qualified quotation evidence rather than generic price figures.",
      "prompt": "Why distinguish freight charge from total landed cost?",
      "answer": "Handling, customs, insurance and other applicable costs may be separate."
     }
    ]
   },
   {
    "id": "maritime-m14",
    "level": 10,
    "title": "Maritime safety and continuity",
    "lessons": [
     {
      "id": "maritime-l14",
      "level": 10,
      "title": "Maritime safety and continuity",
      "text": "Sea state, weather, mechanical condition and commercial delays affect normal service. Safety obligations include competent personnel, approved loading and handling, environmental protection and emergency preparedness. Continuity is evaluated using verified freight service objectives and exercises rather than assumptions about specific facilities.",
      "prompt": "Why must a recovery plan define what successful delivery means?",
      "answer": "Arrival without conforming cargo or documentation may not satisfy the service objective."
     }
    ]
   },
   {
    "id": "maritime-m15",
    "level": 11,
    "title": "International governance and trade geography",
    "lessons": [
     {
      "id": "maritime-l15",
      "level": 11,
      "title": "International governance and trade geography",
      "text": "Maritime shipping connects international markets through carriers, port authorities, regulators, shippers and receivers. IMO develops international standards supporting safe and environmentally responsible shipping. Trade patterns and cargo geography change with market and policy; rely on current aggregate public trade data.",
      "prompt": "Why does shipping require cooperation across jurisdictions?",
      "answer": "Vessels and cargo operate across legal, commercial and regulatory boundaries."
     }
    ]
   },
   {
    "id": "maritime-m16",
    "level": 12,
    "title": "Advanced freight capacity and service evaluation",
    "lessons": [
     {
      "id": "maritime-l16",
      "level": 12,
      "title": "Advanced freight capacity and service evaluation",
      "text": "Evaluate fleet and cargo performance using comparable metrics, defined reporting periods, the cargo's requested service and appropriate uncertainty. Volume and mass allowances differ; utilization depends on equipment and demand. A professional appraisal distinguishes physical capacity, commercial bookings and delivered conforming goods.",
      "prompt": "If a fictional container is 70% filled by volume, can you infer its mass utilization?",
      "answer": "No; cargo density and allowable mass are separate considerations."
     }
    ]
   }
  ]
 },
 {
  "id": "rail",
  "title": "Rail & land transportation",
  "short": "Rail & land",
  "sub": "Vehicle mechanics, freight, civil structures and safety",
  "count": 16,
  "lab": "kinetic",
  "metric": "Commercial service continuity · continuity plan effectiveness",
  "sources": [
   [
    "FRA · Railroad safety",
    "https://railroads.dot.gov/railroad-safety"
   ],
   [
    "FRA · Automated track inspection overview",
    "https://railroads.dot.gov/railroad-safety/partnerships-programs/automated-track-inspection-program-atip"
   ],
   [
    "OpenStax · Mechanics",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "reading": [
   [
    "Railway Security: Protecting Against Manmade and Natural Disasters",
    "Ch. 2 U.S. rail system overview and public-policy context"
   ],
   [
    "Transportation Infrastructure Inspection Field Guide",
    "General observation, documentation and accountable referral"
   ],
   [
    "Sample Paved Trail Inspections Checklist",
    "Inspection documentation and follow-up"
   ],
   [
    "Bridge Security Design Manual",
    "Owner and engineering design-review context"
   ]
  ],
  "modules": [
   {
    "id": "rail-m1",
    "level": 1,
    "title": "Mechanics, force, momentum and energy · Structural loads, friction and fatigue",
    "lessons": [
     {
      "id": "rail-l1",
      "level": 1,
      "title": "Mechanics, force, momentum and energy",
      "text": "Motion follows Newton's laws. Momentum is mass times velocity, while kinetic energy is half mass times speed squared. Rolling can reduce sliding resistance. Mechanical energy changes as forces do work; braking converts or redirects energy. Classroom models help understand these relationships without predicting actual vehicle stopping performance.",
      "prompt": "A 1 kg model moves at 2 m/s. Find kinetic energy.",
      "answer": "2 J, using kinetic energy = ½mv² = ½ × 1 × 2²."
     },
     {
      "id": "rail-l2",
      "level": 1,
      "title": "Structural loads, friction and fatigue",
      "text": "Loads produce stress and deformation in wheelsets, vehicle frames, track and civil structures. Wheel and rail contact transfers forces. Repeated loading may create fatigue even without a single gross overload. Friction influences force transmission; wear changes surfaces. Qualified condition evaluation considers the full approved design.",
      "prompt": "Why can repeated loads matter below an individual overload level?",
      "answer": "Fatigue can accumulate damage over many cycles."
     }
    ]
   },
   {
    "id": "rail-m2",
    "level": 2,
    "title": "Rail, road and bridge materials",
    "lessons": [
     {
      "id": "rail-l3",
      "level": 2,
      "title": "Rail, road and bridge materials",
      "text": "Rail steels, structural steels, concrete, aggregates, asphalt and polymers have different mechanical and environmental properties. Concrete and reinforcement contribute complementary behaviors. Ballast is an engineered granular material. Materials are selected for service, durability, cost and qualification rather than superficial similarity.",
      "prompt": "Why are dimensional fit and material grade separate acceptance criteria?",
      "answer": "Equal geometry does not guarantee equal mechanical or environmental performance."
     }
    ]
   },
   {
    "id": "rail-m3",
    "level": 3,
    "title": "Manufacturing rolling stock and infrastructure components",
    "lessons": [
     {
      "id": "rail-l4",
      "level": 3,
      "title": "Manufacturing rolling stock and infrastructure components",
      "text": "Vehicles combine manufactured frames, wheelsets, bearings, suspension, traction and braking assemblies. Rail and civil products use forming, joining and quality checks. Machine components must meet dimensional, material and functional specifications. Track and bridge construction are distinct qualified civil engineering activities.",
      "prompt": "Why is component traceability important to a maintenance organization?",
      "answer": "It connects installed parts with verified specifications and service records."
     }
    ]
   },
   {
    "id": "rail-m4",
    "level": 4,
    "title": "Diesel and electric locomotives",
    "lessons": [
     {
      "id": "rail-l5",
      "level": 4,
      "title": "Diesel and electric locomotives",
      "text": "Locomotives produce tractive effort to move vehicles. Diesel-electric designs use diesel fuel conversion and electrical traction; electric locomotives receive electrical energy through suitable service arrangements. Traction motors convert electrical energy to mechanical motion, with power electronics supporting appropriate control. Performance is evaluated against approved requirements.",
      "prompt": "What is the traction motor's energy conversion?",
      "answer": "Electrical energy into mechanical torque."
     }
    ]
   },
   {
    "id": "rail-m5",
    "level": 4,
    "title": "Wheelsets, axles, bearings, suspensions and couplings",
    "lessons": [
     {
      "id": "rail-l6",
      "level": 4,
      "title": "Wheelsets, axles, bearings, suspensions and couplings",
      "text": "Wheelsets combine wheels and an axle; bearings support rotating motion. Suspension manages relative motion and vibration between assemblies. Couplings transmit forces between vehicles. Mechanical interfaces must satisfy engineered requirements. These functions are not interchangeable, and actual service requires qualified inspection.",
      "prompt": "Which assembly supports rotation while controlling friction and load transfer?",
      "answer": "The bearing."
     }
    ]
   },
   {
    "id": "rail-m6",
    "level": 4,
    "title": "Braking and signaling principles",
    "lessons": [
     {
      "id": "rail-l7",
      "level": 4,
      "title": "Braking and signaling principles",
      "text": "Braking converts or redirects vehicle kinetic energy to manage motion. Signaling communicates authorized operational information according to an engineered safety system. Brakes, signal equipment and human operational roles have different purposes. Actual operation, testing and configuration must be performed under applicable rules.",
      "prompt": "Why should a simple kinetic-energy equation not be used as a real braking prediction?",
      "answer": "Many vehicle, environmental and engineering conditions affect actual behavior."
     }
    ]
   },
   {
    "id": "rail-m7",
    "level": 4,
    "title": "Rails, ties, ballast and cargo equipment",
    "lessons": [
     {
      "id": "rail-l8",
      "level": 4,
      "title": "Rails, ties, ballast and cargo equipment",
      "text": "Rail provides a running surface; ties support the rail and spread loads; foundation and supporting materials contribute to the civil assembly. Freight handling uses appropriate equipment to move loads and secure custody. Components require engineered design and approved condition assessment.",
      "prompt": "What distinguishes rail from its supporting ties?",
      "answer": "Rail provides running surface; ties support and distribute loads."
     }
    ]
   },
   {
    "id": "rail-m8",
    "level": 5,
    "title": "Freight, passenger rail and intermodal service",
    "lessons": [
     {
      "id": "rail-l9",
      "level": 5,
      "title": "Freight, passenger rail and intermodal service",
      "text": "Freight rail transports goods; passenger rail transports people under different commercial and service requirements. Vehicles, authorized operational organizations and terminals provide complementary functions. Intermodal logistics transfers cargo between transportation modes under traceable documentation.",
      "prompt": "Why cannot vehicle counts alone measure successful freight service?",
      "answer": "Delivered quantity, quality and timing also matter."
     }
    ]
   },
   {
    "id": "rail-m9",
    "level": 5,
    "title": "Commercial road transport and distribution",
    "lessons": [
     {
      "id": "rail-l10",
      "level": 5,
      "title": "Commercial road transport and distribution",
      "text": "Trucks convert engine or electrical energy into traction; transmissions relate speed and torque, and braking controls motion through energy conversion. Warehouses and distribution centers perform commercial receiving, handling and dispatch. Fleet management considers workforce, equipment condition, routes and verified commercial outcomes.",
      "prompt": "Why separate fleet availability from cargo delivery performance?",
      "answer": "Available equipment does not prove that contracted goods were delivered."
     }
    ]
   },
   {
    "id": "rail-m10",
    "level": 6,
    "title": "Civil work, bridges and construction acceptance",
    "lessons": [
     {
      "id": "rail-l11",
      "level": 6,
      "title": "Civil work, bridges and construction acceptance",
      "text": "Transportation infrastructure includes engineered pavement, foundations and structures. Bridge engineering addresses loads, materials and environmental effects through qualified analysis. Approved design, material verification, construction inspection and acceptance form the project lifecycle. Visual observations support but do not replace engineering evaluation.",
      "prompt": "Why should a visual inspector avoid declaring structural capacity?",
      "answer": "Capacity requires qualified analysis and verified evidence beyond appearance."
     }
    ]
   },
   {
    "id": "rail-m11",
    "level": 7,
    "title": "Operations and transportation performance",
    "lessons": [
     {
      "id": "rail-l12",
      "level": 7,
      "title": "Operations and transportation performance",
      "text": "Passenger and freight services use different performance measures: punctuality, completed movements, delivered goods and service quality. A metric must define its reporting interval and service boundary. Operations depend on qualified personnel and approved rules. Safety is not a discretionary tradeoff for schedule performance.",
      "prompt": "What must accompany a punctuality percentage?",
      "answer": "The service definition, observation window and relevant inclusion criteria."
     }
    ]
   },
   {
    "id": "rail-m12",
    "level": 8,
    "title": "Inspection, mechanical wear and maintenance",
    "lessons": [
     {
      "id": "rail-l13",
      "level": 8,
      "title": "Inspection, mechanical wear and maintenance",
      "text": "Track and vehicle inspection programmes document condition according to approved criteria. Wear, fatigue, corrosion and contamination may affect assemblies. A field observation should use date, asset identifier within authorized records, condition description and accountable referral; it is not a repair specification.",
      "prompt": "What is the purpose of a documented referral?",
      "answer": "Qualified personnel can evaluate the condition and determine authorized action."
     }
    ]
   },
   {
    "id": "rail-m13",
    "level": 9,
    "title": "Freight economics and asset budgets",
    "lessons": [
     {
      "id": "rail-l14",
      "level": 9,
      "title": "Freight economics and asset budgets",
      "text": "Cost comparisons include vehicles, civil assets, energy, labor, inspection, depreciation and maintenance. Freight price and actual cost-to-serve are not necessarily equal. Procurement and renewal require approved equipment descriptions, qualified suppliers, integration and acceptance arrangements.",
      "prompt": "Why compare alternatives on an equal delivered service basis?",
      "answer": "Different capacity, quality or duty can make price comparisons misleading."
     }
    ]
   },
   {
    "id": "rail-m14",
    "level": 10,
    "title": "Transportation safety and business continuity",
    "lessons": [
     {
      "id": "rail-l15",
      "level": 10,
      "title": "Transportation safety and business continuity",
      "text": "Weather, natural events and routine equipment problems can affect transport service. Organizations prepare approved plans, exercise responsible roles and verify service recovery through documented evidence. Continuity complements but does not replace safety requirements.",
      "prompt": "What evidence demonstrates that an exercise was valuable?",
      "answer": "Observed performance, lessons, corrective actions, owners and review of completion."
     }
    ]
   },
   {
    "id": "rail-m15",
    "level": 11,
    "title": "Industry regulation, workforce and advanced evaluation",
    "lessons": [
     {
      "id": "rail-l16",
      "level": 11,
      "title": "Industry regulation, workforce and advanced evaluation",
      "text": "Transportation management coordinates owners, carriers, users, regulators and qualified maintenance teams. Regulatory conditions vary by service and jurisdiction. Evaluate a fictional commercial transport alternative using delivered quantity, quality, cost, energy and uncertainty; distinguish public data from organizational records.",
      "prompt": "Why should a fleet performance report include uncertainty and defined terms?",
      "answer": "Decisions depend on valid, comparable measurement rather than inconsistent labels."
     }
    ]
   },
   {
    "id": "rail-m16",
    "level": 12,
    "title": "Advanced mechanical model and capstone",
    "lessons": [
     {
      "id": "rail-l17",
      "level": 12,
      "title": "Advanced mechanical model and capstone",
      "text": "Use a safe tabletop cart model to connect force, rolling friction, energy, mass and measured motion. Then explain material choice, manufacturing, transport economics, inspection and service verification in a technical memorandum. Models are limited abstractions and must not be extrapolated to real railroad operating decisions.",
      "prompt": "A cart's speed doubles at constant mass. How does kinetic energy change?",
      "answer": "It quadruples."
     }
    ]
   }
  ]
 },
 {
  "id": "telecom",
  "title": "Telecommunications",
  "short": "Telecommunications",
  "sub": "Signals, optical science, network services and reliability",
  "count": 20,
  "lab": "wave",
  "metric": "Interdependent service availability · communications reliability",
  "sources": [
   [
    "FCC · Internet Access Services, June 2025",
    "https://docs.fcc.gov/public/attachments/DOC-421557A1.pdf"
   ],
   [
    "OpenStax · Waves, light and optics",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "video": [
   "NASA JPL · How we communicate with faraway spacecraft",
   "https://www.jpl.nasa.gov/edu/resources/video/how-do-we-communicate-with-faraway-spacecraft/"
  ],
  "reading": [
   [
    "Understanding Telecommunications Networks (2nd ed.)",
    "Introductory communication concepts and standardization"
   ],
   [
    "Disaster Recovery Planning for Communications and Critical Infrastructure",
    "Why recovery planning is necessary; general continuity management"
   ]
  ],
  "modules": [
   {
    "id": "telecom-m1",
    "level": 1,
    "title": "Electromagnetic waves, wavelength and frequency",
    "lessons": [
     {
      "id": "telecom-l1",
      "level": 1,
      "title": "Electromagnetic waves, wavelength and frequency",
      "text": "A wave transports energy and information. For a wave propagating at speed v, wavelength equals v divided by frequency. Electromagnetic radiation can propagate in free space; guided media change propagation characteristics. Frequency describes oscillation rate, not signal power.",
      "prompt": "Find wavelength for a classroom wave at 10 m/s and 5 Hz.",
      "answer": "2 m, because wavelength equals propagation speed divided by frequency: 10/5."
     }
    ]
   },
   {
    "id": "telecom-m2",
    "level": 1,
    "title": "Analog and digital information",
    "lessons": [
     {
      "id": "telecom-l2",
      "level": 1,
      "title": "Analog and digital information",
      "text": "Analog signals vary continuously; digital representation uses discrete symbols. Information can be encoded into a physical signal and decoded by receivers. Noise creates uncertainty, attenuation reduces signal strength and distortion changes the shape. Encoding and error-control techniques assist faithful interpretation.",
      "prompt": "Does digital signaling eliminate all physical noise?",
      "answer": "No. Digital information is represented by physical signals affected by conditions."
     }
    ]
   },
   {
    "id": "telecom-m3",
    "level": 1,
    "title": "Modulation and information theory",
    "lessons": [
     {
      "id": "telecom-l3",
      "level": 1,
      "title": "Modulation and information theory",
      "text": "Modulation changes a carrier property to represent information, such as amplitude, frequency or phase. Data rate measures transferred symbols or information under a defined convention. Bandwidth is a frequency range or, in service discussions, a capacity measure. Channel capacity is distinct from achieved throughput.",
      "prompt": "Why can two signals of the same carrier frequency carry different data rates?",
      "answer": "Encoding, bandwidth, modulation and channel properties differ."
     }
    ]
   },
   {
    "id": "telecom-m4",
    "level": 1,
    "title": "Optical physics and guided light",
    "lessons": [
     {
      "id": "telecom-l4",
      "level": 1,
      "title": "Optical physics and guided light",
      "text": "Light refracts when it crosses media having different refractive indices. Engineered optical fibers guide light using a core and cladding with suitable optical properties. Semiconductor emitters convert electrical signals to light; photodetectors recover electrical signals. Optical communications differ from radio but still require encoding and measurement.",
      "prompt": "What is the role of the optical fiber cladding?",
      "answer": "Its optical properties support confinement of light in the guide."
     }
    ]
   },
   {
    "id": "telecom-m5",
    "level": 2,
    "title": "Copper, silica, polymers and semiconductor materials",
    "lessons": [
     {
      "id": "telecom-l5",
      "level": 2,
      "title": "Copper, silica, polymers and semiconductor materials",
      "text": "Copper conductors carry electrical signals, silica glass forms optical media, and polymers provide engineered protection or insulation. Semiconductor materials enable signal generation, processing and detection. Selection balances electrical or optical properties, dimensions, environment, compatibility and qualified product criteria.",
      "prompt": "Why is high electrical conductivity not the defining property of glass fiber?",
      "answer": "Fiber guides light rather than conducting electrical signals."
     }
    ]
   },
   {
    "id": "telecom-m6",
    "level": 3,
    "title": "Manufacturing cables, devices and connectors",
    "lessons": [
     {
      "id": "telecom-l6",
      "level": 3,
      "title": "Manufacturing cables, devices and connectors",
      "text": "Copper cables use controlled conductor geometry and insulation, while optical fibers are manufactured to precise glass and optical characteristics. Connectors align compatible interfaces. Electronic transceivers use semiconductor assemblies and quality verification. Product acceptance requires appropriate tests and traceable records.",
      "prompt": "Why might connectors look similar but be incompatible?",
      "answer": "Physical geometry, interface behavior and specified performance can differ."
     }
    ]
   },
   {
    "id": "telecom-m7",
    "level": 4,
    "title": "Antennas, transmitters, receivers and amplifiers",
    "lessons": [
     {
      "id": "telecom-l7",
      "level": 4,
      "title": "Antennas, transmitters, receivers and amplifiers",
      "text": "An antenna couples electromagnetic energy between a circuit and surrounding space. A transmitter encodes and launches a signal; a receiver detects and interprets it. An amplifier increases signal magnitude but may also influence noise and distortion. Transceiver combines send and receive functionality.",
      "prompt": "Which device converts a received waveform into usable information?",
      "answer": "A receiver, with appropriate decoding."
     }
    ]
   },
   {
    "id": "telecom-m8",
    "level": 4,
    "title": "Optical transmitters, detectors and fiber connectors",
    "lessons": [
     {
      "id": "telecom-l8",
      "level": 4,
      "title": "Optical transmitters, detectors and fiber connectors",
      "text": "An optical emitter converts electrical excitation into light; a photodetector converts light interaction into an electrical signal. Fiber and connectors guide and couple the light. Integrity of the optical interface and qualification of components affect service quality. Actual installation and testing follow approved procedures.",
      "prompt": "Why do optical systems still need electronics?",
      "answer": "Information processing and conversion between optical and electrical signals require electronic devices."
     }
    ]
   },
   {
    "id": "telecom-m9",
    "level": 4,
    "title": "Routers, switches, modems and power supplies",
    "lessons": [
     {
      "id": "telecom-l9",
      "level": 4,
      "title": "Routers, switches, modems and power supplies",
      "text": "Networking equipment directs information according to protocols. A router forwards information among networks; a switch directs information among connected interfaces under its technology's conventions; a modem adapts signaling for its medium. Power supplies convert energy into required electrical forms.",
      "prompt": "Does a router perform the same role as a fiber cable?",
      "answer": "No; a router directs information while a cable carries signals."
     }
    ]
   },
   {
    "id": "telecom-m10",
    "level": 5,
    "title": "Copper and fiber communications",
    "lessons": [
     {
      "id": "telecom-l10",
      "level": 5,
      "title": "Copper and fiber communications",
      "text": "Copper systems use electrical signals over conductors; fiber systems guide optical signals. Both transform information into physical patterns and recover the intended content. Their engineering tradeoffs include medium properties, noise, attenuation, interface compatibility, capacity and economics. Neither medium guarantees a service outcome by itself.",
      "prompt": "Why does the medium alone not determine throughput?",
      "answer": "Electronics, protocols, workload and service conditions also matter."
     }
    ]
   },
   {
    "id": "telecom-m11",
    "level": 5,
    "title": "Radio and cellular networks",
    "lessons": [
     {
      "id": "telecom-l11",
      "level": 5,
      "title": "Radio and cellular networks",
      "text": "Radio communication transports modulated electromagnetic signals through space. Cellular service coordinates radio access and other communication functions to provide mobility and data or voice services. Spectrum is a regulated resource, and qualified engineering manages signal quality. This lesson explains the communication principle rather than an operational network configuration.",
      "prompt": "What separates the cellular service from the radio wave itself?",
      "answer": "The service includes coordinated communication, information processing and commercial functions."
     }
    ]
   },
   {
    "id": "telecom-m12",
    "level": 5,
    "title": "Microwave and satellite communications",
    "lessons": [
     {
      "id": "telecom-l12",
      "level": 5,
      "title": "Microwave and satellite communications",
      "text": "Microwave refers to a range of electromagnetic frequencies used in various applications. Satellite communication links ground and space-based communication equipment using electromagnetic signals. Propagation distance, medium and signal processing influence latency and performance. Actual design requires authorized engineering data.",
      "prompt": "Why can latency differ even when information rate is high?",
      "answer": "Travel and processing time are distinct from throughput."
     }
    ]
   },
   {
    "id": "telecom-m13",
    "level": 5,
    "title": "Internet architecture and voice/data services",
    "lessons": [
     {
      "id": "telecom-l13",
      "level": 5,
      "title": "Internet architecture and voice/data services",
      "text": "The Internet communicates through agreed protocols across interconnected systems. Data is represented in units that can be forwarded and interpreted at endpoints. Voice and video are forms of information transferred with particular service needs; quality depends on measurement criteria including delay, variation and successful delivery.",
      "prompt": "What is the distinction between a physical medium and a protocol?",
      "answer": "A medium carries signals; a protocol defines communication conventions."
     }
    ]
   },
   {
    "id": "telecom-m14",
    "level": 6,
    "title": "Communication infrastructure design and commissioning",
    "lessons": [
     {
      "id": "telecom-l14",
      "level": 6,
      "title": "Communication infrastructure design and commissioning",
      "text": "Communications projects establish service requirements, media specifications, qualified equipment and accepted installation. Verification tests whether the required service and measurements meet approved criteria. Documentation should record scope and responsibility. Network construction is an engineering activity, not simply plugging devices together.",
      "prompt": "Why does a link indication alone not verify contracted service?",
      "answer": "It may not establish throughput, loss, latency or other specified criteria."
     }
    ]
   },
   {
    "id": "telecom-m15",
    "level": 7,
    "title": "Bandwidth, throughput, latency and loss",
    "lessons": [
     {
      "id": "telecom-l15",
      "level": 7,
      "title": "Bandwidth, throughput, latency and loss",
      "text": "Throughput is useful data successfully delivered per time. Latency is elapsed communication time. Loss reflects missing information under a defined measurement method; jitter describes variation in delay. A professional report states the measurement boundary and interval and avoids inferring service quality from one metric.",
      "prompt": "A demonstration delivers 24 megabits in 4 s. Average throughput?",
      "answer": "6 Mb/s, because throughput equals delivered information divided by elapsed time: 24/4."
     }
    ]
   },
   {
    "id": "telecom-m16",
    "level": 8,
    "title": "Network equipment maintenance and verification",
    "lessons": [
     {
      "id": "telecom-l16",
      "level": 8,
      "title": "Network equipment maintenance and verification",
      "text": "Communications maintenance uses approved inspection, cleaning, testing, configuration management and qualified servicing. Material interfaces and environmental conditions influence signal quality. Diagnoses require validated measurements rather than assuming a cause from a service symptom. Replacement requires compatible specifications and accepted service checks.",
      "prompt": "Why verify service after an authorized equipment change?",
      "answer": "Compatibility and performance must be demonstrated against approved requirements."
     }
    ]
   },
   {
    "id": "telecom-m17",
    "level": 9,
    "title": "Telecommunications industry economics",
    "lessons": [
     {
      "id": "telecom-l17",
      "level": 9,
      "title": "Telecommunications industry economics",
      "text": "Communications businesses invest in media, electronics, installation, energy, software, skilled labor and support. Commercial services differ in quality and contractual obligations. Lifecycle comparisons consider capacity, demand and cost boundaries. Procurement prices and delivery estimates must be grounded in actual supplier and project records.",
      "prompt": "Why is device purchase price not a service cost?",
      "answer": "Integration, energy, software, labor and maintenance are separate ownership costs."
     }
    ]
   },
   {
    "id": "telecom-m18",
    "level": 10,
    "title": "Communications reliability and continuity",
    "lessons": [
     {
      "id": "telecom-l18",
      "level": 10,
      "title": "Communications reliability and continuity",
      "text": "Reliable communications require defined service objectives and evidence of availability and quality. Weather, ordinary equipment conditions and commercial events may affect service. Business continuity practices test responsibilities, communications and documented recovery processes. They do not establish results for every unforeseen event.",
      "prompt": "What should a continuity review distinguish?",
      "answer": "Service outcome, confirmed facts, exercise observations, corrective actions and ownership."
     }
    ]
   },
   {
    "id": "telecom-m19",
    "level": 11,
    "title": "Telecommunications standards and regulation",
    "lessons": [
     {
      "id": "telecom-l19",
      "level": 11,
      "title": "Telecommunications standards and regulation",
      "text": "Communications relies on interoperation, agreed standards and jurisdiction-specific spectrum and commercial rules. Standards organizations define technical conventions; regulators have distinct public responsibilities. Qualified professionals verify which current requirements apply to a particular system.",
      "prompt": "Why does a manufacturer specification not replace a regulatory requirement?",
      "answer": "They address different authority, compliance and product obligations."
     }
    ]
   },
   {
    "id": "telecom-m20",
    "level": 12,
    "title": "Advanced digital signal processing and optical evaluation",
    "lessons": [
     {
      "id": "telecom-l20",
      "level": 12,
      "title": "Advanced digital signal processing and optical evaluation",
      "text": "Digital signal processing uses mathematical operations to transform measured signals. Sampling and representation require appropriate assumptions; filtering may reduce certain unwanted variation while affecting information. Optical engineering evaluates guided propagation and measured quality. Compare fictional signals with the same measurement definitions and stated uncertainty.",
      "prompt": "Why must a sampled signal be interpreted using its sampling conditions?",
      "answer": "The representation may omit or distort behavior outside those conditions."
     }
    ]
   }
  ]
 },
 {
  "id": "data",
  "title": "Data centers",
  "short": "Data centers",
  "sub": "Computing architecture, energy and thermal engineering",
  "count": 16,
  "lab": "heat",
  "metric": "Electricity and communications dependencies · service availability",
  "sources": [
   [
    "DOE · Data centers and servers",
    "https://www.energy.gov/cmei/buildings/data-centers-and-servers"
   ],
   [
    "OpenStax · Heat and thermodynamics",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "video": [
   "DOE · Energy 101: Energy Efficient Data Centers",
   "https://www.energy.gov/energysaver/articles/energy-101-video-energy-efficient-data-centers"
  ],
  "reading": [
   [
    "Disaster Recovery Planning for Communications and Critical Infrastructure",
    "Recovery planning objectives and funding"
   ]
  ],
  "modules": [
   {
    "id": "data-m1",
    "level": 1,
    "title": "Semiconductor physics and digital logic · Computer architecture: instruction and memory",
    "lessons": [
     {
      "id": "data-l1",
      "level": 1,
      "title": "Semiconductor physics and digital logic",
      "text": "Semiconductor devices control charge-carrier behavior. Digital logic represents states and combines them according to logical operations. A transistor can serve as a controllable switching element; integrated circuits combine large numbers of devices. Energy is required to switch physical electrical states, and the resulting heat must be managed.",
      "prompt": "Why does a digital computation consume physical energy?",
      "answer": "Logic state changes require electrical processes in physical devices."
     },
     {
      "id": "data-l2",
      "level": 1,
      "title": "Computer architecture: instruction and memory",
      "text": "A processor executes instructions using data from registers and memory hierarchies. Working memory holds active data, while persistent storage retains data under its technology's operating conditions. Input/output interfaces communicate with other devices. Software defines the useful tasks performed by the hardware.",
      "prompt": "Why is memory not equivalent to persistent storage?",
      "answer": "Working memory and storage have different retention and performance roles."
     }
    ]
   },
   {
    "id": "data-m2",
    "level": 1,
    "title": "Electrical energy and thermodynamics",
    "lessons": [
     {
      "id": "data-l3",
      "level": 1,
      "title": "Electrical energy and thermodynamics",
      "text": "Computing equipment uses electrical power to perform operations. Much supplied energy ultimately becomes heat in the surrounding environment. Thermal exchange includes conduction, convection and radiation; a cooling system transfers heat rather than destroying it. Power rating is not the same as energy consumed.",
      "prompt": "A classroom computer averages 80 W for 2 hours. Energy?",
      "answer": "160 Wh or 0.16 kWh."
     }
    ]
   },
   {
    "id": "data-m3",
    "level": 2,
    "title": "Silicon, conductors, insulation and thermal materials",
    "lessons": [
     {
      "id": "data-l4",
      "level": 2,
      "title": "Silicon, conductors, insulation and thermal materials",
      "text": "Computer assemblies use silicon-based electronics, metal conductors, engineered dielectrics, solder materials, structural metals and thermal interface compounds. Thermal conductivity and electrical conductivity describe different properties. A heat-transfer material must fit the intended mechanical and environmental requirements.",
      "prompt": "Why can an electrically insulating material still be useful in heat transfer?",
      "answer": "Thermal and electrical conduction are distinct material behaviors."
     }
    ]
   },
   {
    "id": "data-m4",
    "level": 3,
    "title": "Semiconductor and server manufacturing",
    "lessons": [
     {
      "id": "data-l5",
      "level": 3,
      "title": "Semiconductor and server manufacturing",
      "text": "Semiconductor manufacture creates precisely controlled structures on wafers, followed by packaging and electrical verification. Electronic board assembly joins components, connectors and power circuits. Server assembly combines qualified hardware, mechanical structure and software acceptance. Manufacturing yield differs from final product acceptance.",
      "prompt": "Why are semiconductor fabrication and final server assembly distinct stages?",
      "answer": "One manufactures integrated devices; the other combines verified components into a system."
     }
    ]
   },
   {
    "id": "data-m5",
    "level": 4,
    "title": "Processors, GPUs, RAM and motherboards · Solid-state drives, hard drives and network interfaces",
    "lessons": [
     {
      "id": "data-l6",
      "level": 4,
      "title": "Processors, GPUs, RAM and motherboards",
      "text": "A CPU executes general instructions; a GPU supports highly parallel computations depending on design. RAM holds working data, and a motherboard provides mechanical and electrical interfaces for compatible components. Throughput depends on workload and architecture, not one specification. Devices require compatible power and thermal management.",
      "prompt": "Why is a GPU not automatically faster for every task?",
      "answer": "Different workloads exploit parallelism and memory behavior differently."
     },
     {
      "id": "data-l7",
      "level": 4,
      "title": "Solid-state drives, hard drives and network interfaces",
      "text": "Solid-state storage uses electronic memory technologies; hard drives use magnetic media and moving mechanics. Storage performance includes capacity, throughput, access delay and endurance. Network interfaces exchange encoded signals. Data retention and successful application service are distinct outcomes.",
      "prompt": "Why compare storage not just by its capacity?",
      "answer": "Latency, throughput, endurance, power and service requirements also matter."
     }
    ]
   },
   {
    "id": "data-m6",
    "level": 4,
    "title": "Servers, racks and electrical conversion",
    "lessons": [
     {
      "id": "data-l8",
      "level": 4,
      "title": "Servers, racks and electrical conversion",
      "text": "A server supplies computing functions to clients or other systems. Racks organize compatible equipment and support engineered installation. Power supplies convert electrical energy into specified forms for hardware; energy-storage equipment buffers energy for defined services. Actual facility arrangements require approved design and acceptance.",
      "prompt": "What distinguishes electrical conversion from energy storage?",
      "answer": "Conversion changes electrical form; storage retains energy for later release."
     }
    ]
   },
   {
    "id": "data-m7",
    "level": 4,
    "title": "Cooling equipment and heat exchangers",
    "lessons": [
     {
      "id": "data-l9",
      "level": 4,
      "title": "Cooling equipment and heat exchangers",
      "text": "Heat sinks increase thermal exchange area, fans move air, and pumps move compatible coolant. A heat exchanger transfers energy between media; refrigeration uses work to move heat. Actual equipment selection requires engineering conditions, qualified specifications and maintenance documentation.",
      "prompt": "Why does refrigeration require energy?",
      "answer": "Moving heat against a temperature gradient requires work in a refrigeration cycle."
     }
    ]
   },
   {
    "id": "data-m8",
    "level": 5,
    "title": "Virtualization, cloud and distributed computation",
    "lessons": [
     {
      "id": "data-l10",
      "level": 5,
      "title": "Virtualization, cloud and distributed computation",
      "text": "Virtualization represents computing resources through software-managed abstractions. Distributed computing coordinates tasks among multiple systems. Cloud services offer computing and storage under commercial and technical service definitions. Workload allocation influences efficiency and performance but must be validated with actual measurements.",
      "prompt": "Why is a virtual machine different from a physical server?",
      "answer": "It represents a software-managed allocation of physical computing resources."
     }
    ]
   },
   {
    "id": "data-m9",
    "level": 5,
    "title": "Supporting services and building management",
    "lessons": [
     {
      "id": "data-l11",
      "level": 5,
      "title": "Supporting services and building management",
      "text": "Computing services rely on appropriately engineered electrical, environmental, communications and building services. Monitoring measures defined conditions while management systems present or manage authorized functions. Different boundaries influence facility and IT energy measurements. Actual arrangements vary by facility and require qualified records.",
      "prompt": "Why are computing and supporting energy accounted for separately?",
      "answer": "They serve different functions and can help explain efficiency variation."
     }
    ]
   },
   {
    "id": "data-m10",
    "level": 6,
    "title": "Data center project design and commissioning",
    "lessons": [
     {
      "id": "data-l12",
      "level": 6,
      "title": "Data center project design and commissioning",
      "text": "Facility and technology projects establish service requirements, approved hardware, environmental criteria, documentation, acceptance and handover. Engineering verification checks whether requirements are satisfied, and authorized teams validate changes. Service management includes software and physical equipment lifecycle.",
      "prompt": "Why is installed hardware not sufficient evidence of service readiness?",
      "answer": "Application, quality, safety and integration acceptance remain necessary."
     }
    ]
   },
   {
    "id": "data-m11",
    "level": 7,
    "title": "Computing efficiency, PUE and capacity planning",
    "lessons": [
     {
      "id": "data-l13",
      "level": 7,
      "title": "Computing efficiency, PUE and capacity planning",
      "text": "Power usage effectiveness (PUE) is total facility energy divided by IT equipment energy for a defined interval and boundary. It describes energy overhead rather than application productivity. Capacity planning compares expected workloads with approved service and resource requirements. Measurements must be comparable.",
      "prompt": "A fictional training lab consumes 120 kWh total and 80 kWh for computing. PUE?",
      "answer": "1.5. The ratio alone does not measure useful application work."
     }
    ]
   },
   {
    "id": "data-m12",
    "level": 8,
    "title": "Hardware maintenance and lifecycle management",
    "lessons": [
     {
      "id": "data-l14",
      "level": 8,
      "title": "Hardware maintenance and lifecycle management",
      "text": "Hardware aging includes mechanical wear, thermal effects and changing support availability. Approved condition evaluation, configuration records, software maintenance, verification and responsible disposal support stewardship. A service-level issue cannot be attributed to one device without evidence.",
      "prompt": "Why is data migration part of hardware renewal?",
      "answer": "Qualified service acceptance includes information stewardship and compatibility, not merely installation."
     }
    ]
   },
   {
    "id": "data-m13",
    "level": 9,
    "title": "Data center economics and commercial services",
    "lessons": [
     {
      "id": "data-l15",
      "level": 9,
      "title": "Data center economics and commercial services",
      "text": "Cost considerations include acquisition, energy, cooling, software, workforce, maintenance, network services and equipment refresh. Compare alternatives at equivalent workload and service quality. Actual costs and renewal schedules require project quotations and approved plans.",
      "prompt": "Why can cost per server be misleading?",
      "answer": "Different servers may offer different computing capabilities, energy use and support costs."
     }
    ]
   },
   {
    "id": "data-m14",
    "level": 10,
    "title": "Service availability and recovery assurance",
    "lessons": [
     {
      "id": "data-l16",
      "level": 10,
      "title": "Service availability and recovery assurance",
      "text": "Service availability describes whether defined computing functions meet required criteria over time. Recovery and continuity programmes verify authorized processes, backups and accountable exercises. A powered device or successful backup job alone does not prove the intended service is usable.",
      "prompt": "What distinguishes a completed backup activity from verified recovery capability?",
      "answer": "Evidence that the authorized recovery process produces an acceptable service outcome."
     }
    ]
   },
   {
    "id": "data-m15",
    "level": 11,
    "title": "Industry management and advanced service evaluation",
    "lessons": [
     {
      "id": "data-l17",
      "level": 11,
      "title": "Industry management and advanced service evaluation",
      "text": "Data center managers coordinate hardware, software, facility engineering, customers, suppliers, contracts and privacy obligations. Advanced evaluation combines workload performance, energy accounting, lifecycle costs, service outcomes and accepted uncertainty. Use public concepts and fictional training measurements rather than actual system layouts.",
      "prompt": "Why must service metrics include workload and time boundaries?",
      "answer": "Different workloads or measurement periods can invalidate comparisons."
     }
    ]
   },
   {
    "id": "data-m16",
    "level": 12,
    "title": "Advanced heat and computing capstone",
    "lessons": [
     {
      "id": "data-l18",
      "level": 12,
      "title": "Advanced heat and computing capstone",
      "text": "Evaluate a fictional lab's computing work, consumed energy and waste heat using a transparent boundary. Compare two generic technology options with the same workload, state assumptions and identify missing measurements. Explain what a valid engineering acceptance decision would require.",
      "prompt": "If two systems consume equal energy but one performs twice the useful work, what differs?",
      "answer": "Useful work per unit energy, given comparable measurement and output quality."
     }
    ]
   }
  ]
 },
 {
  "id": "ot",
  "title": "Industrial OT / ICS / SCADA",
  "short": "OT / ICS",
  "sub": "Measurement, automation, feedback and assurance",
  "count": 20,
  "lab": "feedback",
  "metric": "Operational safety and integrity · protective-control assurance",
  "sources": [
   [
    "NIST · Industrial control system definition",
    "https://csrc.nist.gov/glossary/term/industrial_control_system"
   ],
   [
    "OpenStax · Measurement and electrical principles",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "reading": [
   [
    "Critical Infrastructure Security and Resilience: Theories, Methods, Tools and Technologies",
    "Part I governance and risk management; general assurance context"
   ]
  ],
  "modules": [
   {
    "id": "ot-m1",
    "level": 1,
    "title": "Electrical and digital electronics foundations · Networking and industrial information concepts",
    "lessons": [
     {
      "id": "ot-l1",
      "level": 1,
      "title": "Electrical and digital electronics foundations",
      "text": "An industrial instrument relies on physical electrical signals and measurement. Resistance, voltage and current obey circuit relationships; digital logic uses discrete representations. A transducer converts a physical variation into a usable signal. Signal quality and calibration are distinct from the logic applied to the measurement.",
      "prompt": "Why does a digital reading not guarantee an accurate measurement?",
      "answer": "The sensor, conversion and calibration can still introduce uncertainty."
     },
     {
      "id": "ot-l2",
      "level": 1,
      "title": "Networking and industrial information concepts",
      "text": "Connections exchange information through physical media and shared protocols. Encoding represents data; communication quality includes successful delivery and elapsed time. Industrial communication may carry measurements, commands or status information within authorized engineering systems. Design and configuration require appropriate qualified review.",
      "prompt": "What is the difference between measured data and a communication status?",
      "answer": "One estimates a physical state; the other describes information transfer."
     }
    ]
   },
   {
    "id": "ot-m2",
    "level": 1,
    "title": "Instrumentation and measurement science",
    "lessons": [
     {
      "id": "ot-l3",
      "level": 1,
      "title": "Instrumentation and measurement science",
      "text": "A sensor responds to a physical quantity, a transducer converts that response to a usable form, and an instrument provides an interpreted value. Accuracy, resolution, repeatability and uncertainty describe different aspects of measurement. Calibration uses an appropriate traceable reference, not an arbitrary agreement between displays.",
      "prompt": "Why can a precise sensor be inaccurate?",
      "answer": "Its repeated readings may be consistently biased."
     }
    ]
   },
   {
    "id": "ot-m3",
    "level": 1,
    "title": "Automation and feedback theory",
    "lessons": [
     {
      "id": "ot-l4",
      "level": 1,
      "title": "Automation and feedback theory",
      "text": "Automation applies defined rules to measurements and controllable physical functions. An open-loop action does not use measured output as feedback; a closed-loop action compares observations with a reference. A process has dynamics because physical responses can take time. Feedback design requires assumptions and qualified verification.",
      "prompt": "What defines a closed feedback loop?",
      "answer": "The measured output informs the corrective action."
     }
    ]
   },
   {
    "id": "ot-m4",
    "level": 2,
    "title": "Instrumentation and control equipment materials",
    "lessons": [
     {
      "id": "ot-l5",
      "level": 2,
      "title": "Instrumentation and control equipment materials",
      "text": "Electronic assemblies use semiconductor devices, conductors, insulation and engineered enclosures. Sensors may involve metals, ceramics, polymers or optical materials depending on the physical quantity. Material compatibility and environmental requirements influence qualification, not merely price or appearance.",
      "prompt": "Why are sensor materials tied to the measured quantity?",
      "answer": "Physical interactions and environmental compatibility influence response."
     }
    ]
   },
   {
    "id": "ot-m5",
    "level": 3,
    "title": "Manufacture and qualification of industrial electronics",
    "lessons": [
     {
      "id": "ot-l6",
      "level": 3,
      "title": "Manufacture and qualification of industrial electronics",
      "text": "Industrial devices are assembled from circuit boards, components, connectors and housings, then verified against applicable specifications. Sensors may require calibration and traceable documentation. A product must satisfy the required service and environmental criteria, not simply operate in a workshop.",
      "prompt": "What is the difference between calibration and functional verification?",
      "answer": "Calibration compares measurement against a reference; functional verification checks specified behavior."
     }
    ]
   },
   {
    "id": "ot-m6",
    "level": 4,
    "title": "Programmable logic controllers",
    "lessons": [
     {
      "id": "ot-l7",
      "level": 4,
      "title": "Programmable logic controllers",
      "text": "A PLC is an industrial computing device designed to execute defined logic for authorized control functions. Input interfaces represent observations; output interfaces communicate an intended action; processing evaluates the defined programme. Actual industrial programming and deployment require approved engineering change and validation.",
      "prompt": "What is a controller's abstract role?",
      "answer": "Evaluate defined rules using information and produce intended outputs."
     }
    ]
   },
   {
    "id": "ot-m7",
    "level": 4,
    "title": "RTUs, DCS and supervisory systems",
    "lessons": [
     {
      "id": "ot-l8",
      "level": 4,
      "title": "RTUs, DCS and supervisory systems",
      "text": "Remote terminal units, distributed control systems and supervisory control/data acquisition systems are industrial computing families. They support different forms of information acquisition, control and oversight. Their names describe broad functions rather than a universal arrangement. Specific configurations vary by organization and design.",
      "prompt": "Why shouldn't equipment family labels be treated as a complete system design?",
      "answer": "Actual capabilities, architecture and qualified requirements vary."
     }
    ]
   },
   {
    "id": "ot-m8",
    "level": 4,
    "title": "Human-machine interfaces and process displays",
    "lessons": [
     {
      "id": "ot-l9",
      "level": 4,
      "title": "Human-machine interfaces and process displays",
      "text": "An HMI presents information to personnel and may support authorized interaction. Displays translate measured or computed information into a usable representation. Visual clarity, meaningful units, validated indications and human factors support interpretation. A displayed value must be distinguished from a confirmed physical condition.",
      "prompt": "Why can a believable display still be inaccurate?",
      "answer": "Measurement, interpretation or communication uncertainty may affect it."
     }
    ]
   },
   {
    "id": "ot-m9",
    "level": 4,
    "title": "Sensors, transducers and industrial instruments",
    "lessons": [
     {
      "id": "ot-l10",
      "level": 4,
      "title": "Sensors, transducers and industrial instruments",
      "text": "Temperature, pressure, force and displacement are physical quantities that can be measured using different sensing mechanisms. Transducers convert a physical response to a suitable signal. An instrument's range, repeatability and uncertainty describe its intended measurement behavior. Qualified selection and calibration are essential.",
      "prompt": "What determines whether a measuring device is suitable?",
      "answer": "Its specified measurement performance and environment relative to the requirement."
     }
    ]
   },
   {
    "id": "ot-m10",
    "level": 4,
    "title": "Actuators, motors, control valves and drives",
    "lessons": [
     {
      "id": "ot-l11",
      "level": 4,
      "title": "Actuators, motors, control valves and drives",
      "text": "Actuators convert an input into physical action. Motors produce torque, valves manage liquid or gas movement within approved function, and variable-frequency drives convert electrical power to govern compatible motor behavior. Engineering qualification relates command, physical response and measured performance. Servicing requires authorized procedures.",
      "prompt": "What separates a sensor from an actuator?",
      "answer": "A sensor observes a state; an actuator changes a physical state."
     }
    ]
   },
   {
    "id": "ot-m11",
    "level": 5,
    "title": "Open-loop and closed-loop control",
    "lessons": [
     {
      "id": "ot-l12",
      "level": 5,
      "title": "Open-loop and closed-loop control",
      "text": "Consider a classroom heated-beaker analogy. An open-loop model applies a fixed amount of heat regardless of the observed temperature; a closed-loop model uses measured temperature relative to a teaching reference. Real systems have time response, physical limits and measurement uncertainty. The instructional simulation is not industrial code.",
      "prompt": "When a measurement informs the next correction, is the model open or closed loop?",
      "answer": "Closed loop."
     }
    ]
   },
   {
    "id": "ot-m12",
    "level": 5,
    "title": "Setpoint, process response and dynamics",
    "lessons": [
     {
      "id": "ot-l13",
      "level": 5,
      "title": "Setpoint, process response and dynamics",
      "text": "A setpoint is a desired reference; a measured variable is an observation. Their difference can inform an abstract feedback rule. Physical responses may not be immediate: inertia, thermal mass and fluid storage introduce dynamics. A stable response is not synonymous with perfectly accurate sensing.",
      "prompt": "Why does a thermal demonstration respond gradually?",
      "answer": "The object has thermal mass and heat transfer takes time."
     }
    ]
   },
   {
    "id": "ot-m13",
    "level": 5,
    "title": "PID concepts in isolated models",
    "lessons": [
     {
      "id": "ot-l14",
      "level": 5,
      "title": "PID concepts in isolated models",
      "text": "Proportional action responds to current difference, integral action to accumulated difference and derivative action to rate of change. These are mathematical concepts in feedback theory. Their effect depends on dynamics, measurement and constraints. Coursework uses isolated fictional models and does not prescribe real controller settings.",
      "prompt": "What distinguishes the integral term conceptually?",
      "answer": "It reflects accumulated difference over time, not only the current difference."
     }
    ]
   },
   {
    "id": "ot-m14",
    "level": 6,
    "title": "Industrial engineering and acceptance",
    "lessons": [
     {
      "id": "ot-l15",
      "level": 6,
      "title": "Industrial engineering and acceptance",
      "text": "An automation project begins with functional requirements, documented design and approved equipment. Verification checks defined behavior using qualified test evidence; acceptance requires appropriate authorization. Changes must be controlled and reviewed, preserving records. Safety functions have separate assurance responsibilities.",
      "prompt": "Why does passing a single functional demonstration not prove overall safety?",
      "answer": "Acceptance must address approved requirements, conditions and distinct assurance functions."
     }
    ]
   },
   {
    "id": "ot-m15",
    "level": 7,
    "title": "Process monitoring and assurance",
    "lessons": [
     {
      "id": "ot-l16",
      "level": 7,
      "title": "Process monitoring and assurance",
      "text": "Measurement systems provide estimates of physical operations. An alarm or indicator is a signal requiring qualified interpretation, not a diagnosis by itself. Operators use documented procedures and authorized observations. Performance measures must specify the intended service, data quality and time boundary.",
      "prompt": "Why should process observations be validated before management conclusions?",
      "answer": "Measurement and context uncertainty can produce misleading interpretations."
     }
    ]
   },
   {
    "id": "ot-m16",
    "level": 8,
    "title": "Industrial maintenance and change control",
    "lessons": [
     {
      "id": "ot-l17",
      "level": 8,
      "title": "Industrial maintenance and change control",
      "text": "Equipment maintenance and software or configuration changes require approved scope, competent personnel, documented verification and accountable acceptance. Material condition, measurement integrity and service support influence lifecycle decisions. No generic servicing frequency or configuration applies to every device.",
      "prompt": "Why is change history important to the owner?",
      "answer": "It supports traceability, verification and accountable engineering decisions."
     }
    ]
   },
   {
    "id": "ot-m17",
    "level": 9,
    "title": "Purchase, integration and lifecycle economics",
    "lessons": [
     {
      "id": "ot-l18",
      "level": 9,
      "title": "Purchase, integration and lifecycle economics",
      "text": "Automation equipment cost is not limited to components. Design engineering, integration, documentation, testing, workforce training, support and eventual renewal form part of cost. Qualified specifications and supplier commitments determine project estimates. Verification is a necessary deliverable rather than an optional expense.",
      "prompt": "What can make a low acquisition quote expensive over time?",
      "answer": "Integration, support, training, maintenance and renewal expenses."
     }
    ]
   },
   {
    "id": "ot-m18",
    "level": 10,
    "title": "Functional safety and protective-control assurance",
    "lessons": [
     {
      "id": "ot-l19",
      "level": 10,
      "title": "Functional safety and protective-control assurance",
      "text": "Functional safety concerns whether an engineered protective function performs its defined purpose when applicable. Independent competence, documentation and verified acceptance underpin assurance. Defensive cybersecurity governance addresses authorized access, changes and evidence, with responsibilities set by the organization. This course uses no real system access or instructions to bypass safeguards.",
      "prompt": "What is the difference between a safety claim and safety evidence?",
      "answer": "A claim states expected function; evidence documents competent verification."
     }
    ]
   },
   {
    "id": "ot-m19",
    "level": 11,
    "title": "Industry governance and advanced control capstone",
    "lessons": [
     {
      "id": "ot-l20",
      "level": 11,
      "title": "Industry governance and advanced control capstone",
      "text": "Industrial control management coordinates operators, engineering, maintenance, safety, security and suppliers. A qualified professional evaluates a fictional feedback model's behavior and assumptions, defines assurance evidence and communicates uncertainty. Service continuity is assessed through documented outcomes, not predictions of asset-specific disruption.",
      "prompt": "Why distinguish a laboratory model from an operational controller?",
      "answer": "The model lacks full physical, safety, regulatory and approved engineering context."
     }
    ]
   },
   {
    "id": "ot-m20",
    "level": 12,
    "title": "Advanced systems engineering and measurement interpretation",
    "lessons": [
     {
      "id": "ot-l21",
      "level": 12,
      "title": "Advanced systems engineering and measurement interpretation",
      "text": "Combine an abstract feedback demonstration, validated sensor comparison and documented functional requirement into a concept review. Explain control objective, observed state, evidence quality and acceptance limitations. The capstone is a reasoning exercise for professional communication, not a control installation or tuning procedure.",
      "prompt": "What is needed to claim a model represents a real process?",
      "answer": "Qualified validation of assumptions, measurements and scope against appropriate evidence."
     }
    ]
   }
  ]
 },
 {
  "id": "manufacturing",
  "title": "Critical manufacturing",
  "short": "Manufacturing",
  "sub": "Materials, machining, process capability and qualification",
  "count": 20,
  "lab": "strain",
  "metric": "Production continuity · business recovery performance",
  "sources": [
   [
    "USGS · Material supply chains",
    "https://www.usgs.gov/programs/mineral-resources-program/science/mineral-supply-chain-analysis"
   ],
   [
    "OpenStax · Material, heat and mechanics",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "reading": [
   [
    "Protection of Critical Infrastructure",
    "Quality management and anticipatory business planning"
   ]
  ],
  "modules": [
   {
    "id": "manufacturing-m1",
    "level": 1,
    "title": "Materials engineering, stress and strain · Metallurgy and thermal processing",
    "lessons": [
     {
      "id": "manufacturing-l1",
      "level": 1,
      "title": "Materials engineering, stress and strain",
      "text": "Materials engineers connect atomic structure, microstructure, processing and properties. Stress is force per area and strain is relative change in dimensions. Elastic deformation can reverse; plastic deformation remains. Stiffness, strength, hardness and toughness describe different behaviors. Tests establish measured properties under stated conditions.",
      "prompt": "Why does greater hardness not necessarily mean greater toughness?",
      "answer": "Indentation resistance and energy absorbed before fracture are distinct."
     },
     {
      "id": "manufacturing-l2",
      "level": 1,
      "title": "Metallurgy and thermal processing",
      "text": "Crystal structure, phases and defects affect metallic properties. Heat treatment can alter microstructure without changing overall shape. Processing history influences strength, ductility and other properties. Alloys are selected for engineered requirements and verified with material records and appropriate tests.",
      "prompt": "How can heat treatment change strength without changing nominal composition?",
      "answer": "It changes microstructure and phase distribution."
     }
    ]
   },
   {
    "id": "manufacturing-m2",
    "level": 1,
    "title": "Manufacturing chemistry and polymers",
    "lessons": [
     {
      "id": "manufacturing-l3",
      "level": 1,
      "title": "Manufacturing chemistry and polymers",
      "text": "Chemical composition and bonding determine reaction behavior, thermal properties and processing response. Polymers can have molecular chains with different structures; thermoplastics and thermosets respond differently to processing. Chemical manufacturing and finishing require qualified equipment, safety and environmental stewardship.",
      "prompt": "Why are polymers not interchangeable merely because they have similar colors?",
      "answer": "Composition, molecular structure and properties can differ."
     }
    ]
   },
   {
    "id": "manufacturing-m3",
    "level": 1,
    "title": "Dimensional measurement and tolerances",
    "lessons": [
     {
      "id": "manufacturing-l4",
      "level": 1,
      "title": "Dimensional measurement and tolerances",
      "text": "A tolerance specifies the permissible variation from a nominal characteristic. Measurement uncertainty characterizes doubt about the measured result. Calibration supports traceability. Repeatable readings are not necessarily accurate. Defensible acceptance requires the specified method, suitable instrument and documented results.",
      "prompt": "A sample reads consistently but the instrument reference is biased. What must be evaluated?",
      "answer": "Measurement accuracy and calibration, not just repeatability."
     }
    ]
   },
   {
    "id": "manufacturing-m4",
    "level": 2,
    "title": "Metals, ceramics, polymers and composites",
    "lessons": [
     {
      "id": "manufacturing-l5",
      "level": 2,
      "title": "Metals, ceramics, polymers and composites",
      "text": "Manufacturing uses material families selected for properties, environmental compatibility, geometry and cost. Metals offer combinations of conductivity, stiffness and ductility; ceramics can offer temperature or wear performance; polymers may provide low density and insulation; composites tailor combined behavior. Selection depends on the required service.",
      "prompt": "What is the advantage of a composite material concept?",
      "answer": "Different constituents can contribute complementary properties."
     }
    ]
   },
   {
    "id": "manufacturing-m5",
    "level": 3,
    "title": "Casting, forging, rolling and extrusion",
    "lessons": [
     {
      "id": "manufacturing-l6",
      "level": 3,
      "title": "Casting, forging, rolling and extrusion",
      "text": "Casting forms a solid by cooling material in a mold. Forging reshapes through compressive force. Rolling passes material through rotating tooling to change geometry; extrusion forms a section through a die. Process choice depends on material response, geometry, properties and economics. Proper qualification verifies results.",
      "prompt": "Which method typically produces a continuous shaped cross section through a die?",
      "answer": "Extrusion. Material flows through the shaped opening to create a continuous cross section."
     }
    ]
   },
   {
    "id": "manufacturing-m6",
    "level": 3,
    "title": "Machining: turning, milling and grinding",
    "lessons": [
     {
      "id": "manufacturing-l7",
      "level": 3,
      "title": "Machining: turning, milling and grinding",
      "text": "Machining removes material to produce geometry or surface condition. Turning typically rotates a workpiece while a tool cuts; milling uses rotating tools; grinding removes material with abrasive action. Tool shape, material, fixture and measurement all affect output. Actual machining procedures require qualified training and safety.",
      "prompt": "What distinguishes machining from forming?",
      "answer": "Machining removes material; forming changes shape through deformation."
     }
    ]
   },
   {
    "id": "manufacturing-m7",
    "level": 3,
    "title": "Joining, welding and heat treatment",
    "lessons": [
     {
      "id": "manufacturing-l8",
      "level": 3,
      "title": "Joining, welding and heat treatment",
      "text": "Joining connects materials through mechanical, metallurgical or adhesive methods. Welding establishes a material joint by an appropriate energy process. Heat treatment modifies material behavior through controlled thermal history. Joint quality and material properties must be verified using approved methods.",
      "prompt": "Can a visually smooth joint establish its structural quality?",
      "answer": "No; qualified inspection and acceptance are required."
     }
    ]
   },
   {
    "id": "manufacturing-m8",
    "level": 3,
    "title": "Injection molding, additive and semiconductor fabrication",
    "lessons": [
     {
      "id": "manufacturing-l9",
      "level": 3,
      "title": "Injection molding, additive and semiconductor fabrication",
      "text": "Injection molding shapes suitable material in a mold; additive manufacturing builds objects through successive material deposition or consolidation. Semiconductor fabrication creates highly controlled electronic structures followed by packaging and verification. Each technology has distinctive geometry, material and quality constraints.",
      "prompt": "What distinguishes additive manufacturing from subtractive machining?",
      "answer": "Additive builds material, while subtractive removes material."
     }
    ]
   },
   {
    "id": "manufacturing-m9",
    "level": 4,
    "title": "CNC machines, lathes and mills",
    "lessons": [
     {
      "id": "manufacturing-l10",
      "level": 4,
      "title": "CNC machines, lathes and mills",
      "text": "Machine tools control relative motion between a workpiece and tooling. CNC systems use defined automated motion commands under approved programmes. Lathes and milling machines are machine families with distinct motion relationships. Fixtures, tools, instruments and qualified verification determine whether required geometry is achieved.",
      "prompt": "Why is CNC automation not itself quality assurance?",
      "answer": "The process, material, tooling and measurement must still produce conforming output."
     }
    ]
   },
   {
    "id": "manufacturing-m10",
    "level": 4,
    "title": "Presses, furnaces, cutting tools and fixtures",
    "lessons": [
     {
      "id": "manufacturing-l11",
      "level": 4,
      "title": "Presses, furnaces, cutting tools and fixtures",
      "text": "A press provides controlled mechanical force for appropriate forming or assembly. Furnaces provide controlled thermal environments. Cutting tools remove material; fixtures locate and support workpieces. Materials and process requirements determine tool and equipment suitability. Equipment selection must include qualified ratings and acceptance.",
      "prompt": "What distinguishes a fixture from a cutting tool?",
      "answer": "A fixture locates and supports; a cutting tool changes geometry by removing material."
     }
    ]
   },
   {
    "id": "manufacturing-m11",
    "level": 4,
    "title": "Industrial robots, conveyors and inspection tools",
    "lessons": [
     {
      "id": "manufacturing-l12",
      "level": 4,
      "title": "Industrial robots, conveyors and inspection tools",
      "text": "Robots perform programmed motion tasks; conveyors move items between handling points. Measuring instruments establish physical characteristics against a method and standard. Inspection may be manual or automated, but both require validated measurement. Safety and qualified integration are distinct from throughput.",
      "prompt": "Why is the robot's repeatability not proof of product quality?",
      "answer": "The process, tools, material and measurement must meet specifications."
     }
    ]
   },
   {
    "id": "manufacturing-m12",
    "level": 5,
    "title": "Production flow and quality assurance",
    "lessons": [
     {
      "id": "manufacturing-l13",
      "level": 5,
      "title": "Production flow and quality assurance",
      "text": "Production transforms stock into parts, assemblies or finished goods. Each stage has defined requirements and traceable evidence. First-pass yield counts items passing acceptance without rework; final yield may include authorized rework. A high processing rate is not necessarily high qualified output.",
      "prompt": "A practice run produces 20 items and 17 pass first inspection. Yield?",
      "answer": "85%, calculated as 17 accepted items divided by 20 total items × 100."
     }
    ]
   },
   {
    "id": "manufacturing-m13",
    "level": 6,
    "title": "Factory construction, equipment installation and acceptance",
    "lessons": [
     {
      "id": "manufacturing-l14",
      "level": 6,
      "title": "Factory construction, equipment installation and acceptance",
      "text": "Manufacturing projects integrate civil work, equipment, safe services, tooling, training and qualification. A commissioning plan verifies the defined functions under approved criteria. Production qualification then evaluates whether the process generates conforming products. Changes require accountable review.",
      "prompt": "Why is installing a machine distinct from qualifying production?",
      "answer": "Installed equipment may not yet make verified conforming products."
     }
    ]
   },
   {
    "id": "manufacturing-m14",
    "level": 7,
    "title": "Production engineering and lean principles",
    "lessons": [
     {
      "id": "manufacturing-l15",
      "level": 7,
      "title": "Production engineering and lean principles",
      "text": "Production engineering studies capacity, quality, time and resource consumption. Lean approaches identify non-value-adding work while respecting safety and quality. Cycle time and throughput require specified boundaries; work-in-process and completed output are different measures. Local optimization may not improve total service.",
      "prompt": "Why distinguish machine cycle time from completed production throughput?",
      "answer": "The broader production service includes other activities and acceptance."
     }
    ]
   },
   {
    "id": "manufacturing-m15",
    "level": 7,
    "title": "Statistical process control",
    "lessons": [
     {
      "id": "manufacturing-l16",
      "level": 7,
      "title": "Statistical process control",
      "text": "A process produces variation; statistical methods help distinguish patterns in measured results. Specification limits come from requirements while statistical control limits describe observed process behavior under assumptions. A stable process can still produce nonconforming output. Evidence-based quality decisions require suitable data.",
      "prompt": "Can a process be statistically stable yet fail to meet tolerances?",
      "answer": "Yes. Stability and specification conformity are different."
     }
    ]
   },
   {
    "id": "manufacturing-m16",
    "level": 8,
    "title": "Predictive maintenance and measurement traceability",
    "lessons": [
     {
      "id": "manufacturing-l17",
      "level": 8,
      "title": "Predictive maintenance and measurement traceability",
      "text": "Condition-based work uses validated observations to support authorized decisions; preventive work follows an approved schedule or requirement. Predictive analytics estimates future condition using models and evidence, with uncertainty. Calibration, traceability and documented maintenance help preserve confidence in accepted output.",
      "prompt": "Why must predictive results be verified rather than accepted automatically?",
      "answer": "Models may have assumptions, data errors and uncertain validity."
     }
    ]
   },
   {
    "id": "manufacturing-m17",
    "level": 9,
    "title": "Production economics and supplier qualification",
    "lessons": [
     {
      "id": "manufacturing-l18",
      "level": 9,
      "title": "Production economics and supplier qualification",
      "text": "Manufacturing costs include material, labor, equipment, tools, energy, inspection, scrap and overhead. Supplier qualification verifies ability to provide approved requirements and documented evidence. Procurement compares scope, conformity and lifecycle value; delivery and replacement timing come from supplier commitments and project records.",
      "prompt": "Why is material purchase price alone not the cost of a finished part?",
      "answer": "Processing, labor, tooling, quality and other costs contribute."
     }
    ]
   },
   {
    "id": "manufacturing-m18",
    "level": 10,
    "title": "Production continuity and business recovery",
    "lessons": [
     {
      "id": "manufacturing-l19",
      "level": 10,
      "title": "Production continuity and business recovery",
      "text": "Manufacturing reliability is verified through qualified production outcomes, not merely equipment operating status. Natural hazards, routine failures and commercial variability can affect services. Business continuity involves approved responsibilities, workforce readiness and acceptance criteria for restored production. Exercises identify improvement actions.",
      "prompt": "Why must recovery include product acceptance?",
      "answer": "Machine operation alone does not guarantee conforming goods."
     }
    ]
   },
   {
    "id": "manufacturing-m19",
    "level": 11,
    "title": "Industry management, regulation and traceability",
    "lessons": [
     {
      "id": "manufacturing-l20",
      "level": 11,
      "title": "Industry management, regulation and traceability",
      "text": "Manufacturing management coordinates suppliers, quality, engineering, workforce, customers and environmental and safety obligations. Traceability connects product records with relevant material, processing and acceptance evidence. Regulations and standards vary by product and jurisdiction; competent verification is necessary.",
      "prompt": "What is the value of traceability after an identified quality issue?",
      "answer": "It helps qualified personnel evaluate the associated records and product conformity."
     }
    ]
   },
   {
    "id": "manufacturing-m20",
    "level": 12,
    "title": "Advanced manufacturing engineering capstone",
    "lessons": [
     {
      "id": "manufacturing-l21",
      "level": 12,
      "title": "Advanced manufacturing engineering capstone",
      "text": "Select a fictional machined teaching part and compare two process families using material response, geometry, tolerances, measurement, cost and quality. Explain the limitations of available data before making a justified recommendation. The exercise builds professional engineering reasoning instead of prescribing actual machine settings.",
      "prompt": "What should a process recommendation state besides expected cost?",
      "answer": "Specification, quality evidence, assumptions, safety, lifecycle and acceptance requirements."
     }
    ]
   }
  ]
 },
 {
  "id": "health",
  "title": "Healthcare infrastructure",
  "short": "Healthcare",
  "sub": "Biomedical equipment, clinical services and facility assurance",
  "count": 16,
  "lab": "measurement",
  "metric": "Patient safety and care continuity · verified clinical service",
  "sources": [
   [
    "WHO · Medical equipment maintenance programme",
    "https://www.who.int/publications/i/item/9789241501538"
   ],
   [
    "OpenStax · Physical principles of medical technologies",
    "https://openstax.org/subjects/physics"
   ]
  ],
  "reading": [
   [
    "Disaster Recovery Planning for Communications and Critical Infrastructure",
    "General healthcare continuity planning"
   ],
   [
    "21st Century Security and CPTED",
    "Building planning, standards of care and architect/engineer interface"
   ]
  ],
  "modules": [
   {
    "id": "health-m1",
    "level": 1,
    "title": "Human physiology and biomedical engineering · Medical electronics and measurement science",
    "lessons": [
     {
      "id": "health-l1",
      "level": 1,
      "title": "Human physiology and biomedical engineering",
      "text": "Biomedical engineering applies physical and engineering principles to health-related technologies. Biological systems have variables such as temperature, pressure, volume and electrical activity. Measurement supports but does not replace clinical interpretation. Device performance, intended use and clinical context differ. Patient care requires qualified health professionals.",
      "prompt": "Why does a measured physiological quantity not establish a diagnosis alone?",
      "answer": "Clinical context, measurement validity and professional interpretation are required."
     },
     {
      "id": "health-l2",
      "level": 1,
      "title": "Medical electronics and measurement science",
      "text": "Sensors and electronic circuits acquire, convert and represent signals. Amplification makes a signal easier to process while noise and calibration affect accuracy. Displayed results have uncertainty. Biomedical equipment is evaluated against specified performance and safety requirements under approved methods.",
      "prompt": "Why is a large displayed signal not necessarily a more accurate signal?",
      "answer": "Amplitude does not establish measurement validity or calibration."
     }
    ]
   },
   {
    "id": "health-m2",
    "level": 1,
    "title": "Fluid mechanics and medical imaging physics",
    "lessons": [
     {
      "id": "health-l3",
      "level": 1,
      "title": "Fluid mechanics and medical imaging physics",
      "text": "Fluid pressure and flow are different physical quantities relevant to some medical technologies. Medical imaging uses interactions of acoustic, electromagnetic or other physical energy with tissues to produce information. Imaging technologies have different principles and qualified clinical applications. These lessons do not provide clinical operating procedures.",
      "prompt": "What is the distinction between medical imaging and therapeutic energy delivery?",
      "answer": "Imaging acquires information; treatment uses an intended clinical intervention."
     }
    ]
   },
   {
    "id": "health-m3",
    "level": 2,
    "title": "Medical material compatibility and device manufacture",
    "lessons": [
     {
      "id": "health-l4",
      "level": 2,
      "title": "Medical material compatibility and device manufacture",
      "text": "Medical equipment uses engineered metals, ceramics, polymers, electronics and optical materials. Material selection may consider mechanical behavior, intended patient contact, sterilization compatibility and regulated performance. Manufacturing and qualification establish the device's intended use. Components cannot be substituted solely on visual similarity.",
      "prompt": "Why is material compatibility important beyond strength?",
      "answer": "Contact, cleaning, environmental conditions and intended use may affect safety and performance."
     }
    ]
   },
   {
    "id": "health-m4",
    "level": 3,
    "title": "Healthcare equipment manufacturing and acceptance",
    "lessons": [
     {
      "id": "health-l5",
      "level": 3,
      "title": "Healthcare equipment manufacturing and acceptance",
      "text": "Medical device manufacturers define performance and build qualified assemblies using controlled processes and verification. Clinical procurement includes intended function, regulatory status, training, compatibility and support. Biomedical teams participate in acceptance and documented stewardship under their organization's procedures.",
      "prompt": "Why is a purchase receipt not clinical equipment acceptance?",
      "answer": "It provides transaction evidence, not verified safety or performance."
     }
    ]
   },
   {
    "id": "health-m5",
    "level": 4,
    "title": "Patient monitors and infusion devices · Ventilators and anesthesia equipment",
    "lessons": [
     {
      "id": "health-l6",
      "level": 4,
      "title": "Patient monitors and infusion devices",
      "text": "A physiological monitor acquires and displays measured information using appropriate sensors and electronics. An infusion device supports controlled fluid delivery under qualified clinical supervision. These equipment families perform different functions and have manufacturer-approved inspection and service requirements.",
      "prompt": "Why is a monitor not a treatment device by definition?",
      "answer": "Its principal function is acquiring and representing information, not administering treatment."
     },
     {
      "id": "health-l7",
      "level": 4,
      "title": "Ventilators and anesthesia equipment",
      "text": "Ventilation equipment supports aspects of breathing under clinical supervision; anesthesia equipment supports qualified clinical anesthesia care. Their operation involves fluid mechanics, gas behavior, measurement and protective functions. Intended uses and verification require trained clinicians and biomedical professionals. This lesson does not teach clinical settings or procedures.",
      "prompt": "What is a shared engineering principle in gas-handling medical equipment?",
      "answer": "Pressure, volume, flow and measurement must be interpreted under approved requirements."
     }
    ]
   },
   {
    "id": "health-m6",
    "level": 4,
    "title": "X-ray, CT, MRI and ultrasound",
    "lessons": [
     {
      "id": "health-l8",
      "level": 4,
      "title": "X-ray, CT, MRI and ultrasound",
      "text": "X-ray imaging uses electromagnetic interactions; CT reconstructs cross-sectional image information from measured projections. MRI uses magnetic-field and radiofrequency phenomena; ultrasound uses acoustic waves. Each technology produces distinct information and has specialized safety and clinical requirements. Qualified operators determine appropriate use.",
      "prompt": "Which modality uses sound waves as the basic imaging mechanism?",
      "answer": "Ultrasound."
     }
    ]
   },
   {
    "id": "health-m7",
    "level": 4,
    "title": "Laboratory analyzers, sterilization and refrigeration",
    "lessons": [
     {
      "id": "health-l9",
      "level": 4,
      "title": "Laboratory analyzers, sterilization and refrigeration",
      "text": "Laboratory analyzers measure selected sample properties through validated methods. Sterilization equipment supports processes designed to achieve a required microbiological outcome; refrigeration maintains specified storage environments. Equipment qualification, quality records and authorized verification matter. Visual appearance is not proof of sterility or preserved product quality.",
      "prompt": "Why can't visually clean equipment be assumed sterile?",
      "answer": "Sterility is a validated microbiological requirement, not an appearance judgment."
     }
    ]
   },
   {
    "id": "health-m8",
    "level": 5,
    "title": "Hospitals, emergency care, intensive and surgical services",
    "lessons": [
     {
      "id": "health-l10",
      "level": 5,
      "title": "Hospitals, emergency care, intensive and surgical services",
      "text": "A healthcare facility combines clinical services, staff, equipment, records, environmental services and supplies. Emergency, intensive, surgical, diagnostic and other care functions have different clinical objectives. Supporting services enable care but do not by themselves establish its quality. Service definitions and responsible roles must be clear.",
      "prompt": "Why isn't the count of functioning devices a measure of clinical care availability?",
      "answer": "Staffing, facilities, supplies and accepted clinical criteria also matter."
     }
    ]
   },
   {
    "id": "health-m9",
    "level": 5,
    "title": "Medical supplies, pharmaceuticals and supporting services",
    "lessons": [
     {
      "id": "health-l11",
      "level": 5,
      "title": "Medical supplies, pharmaceuticals and supporting services",
      "text": "Medical supply chains connect qualified manufacturers, storage, transportation, authorized receiving and clinical use. Pharmaceutical products require applicable quality and regulatory controls. Electrical, water, ventilation, information and environmental services support clinical care. Medical gas technologies are specialized qualified building and equipment services.",
      "prompt": "Why does product arrival not prove readiness for clinical use?",
      "answer": "Storage, traceability, quality acceptance and intended clinical suitability must be verified."
     }
    ]
   },
   {
    "id": "health-m10",
    "level": 6,
    "title": "Healthcare facilities design and commissioning",
    "lessons": [
     {
      "id": "health-l12",
      "level": 6,
      "title": "Healthcare facilities design and commissioning",
      "text": "A healthcare project translates clinical service requirements into approved facilities and device specifications. Design, construction, integration, training, biomedical verification and clinical service acceptance form the project lifecycle. Patient safety governs acceptance. Actual installation and maintenance take place under qualified engineering and clinical authority.",
      "prompt": "What distinguishes equipment installation from qualified clinical acceptance?",
      "answer": "Verified performance, intended use, safety, training and accountable approval."
     }
    ]
   },
   {
    "id": "health-m11",
    "level": 7,
    "title": "Clinical service performance and records",
    "lessons": [
     {
      "id": "health-l13",
      "level": 7,
      "title": "Clinical service performance and records",
      "text": "Healthcare management defines service objectives, quality criteria, patient privacy and reporting boundaries. Measurements can include availability, completed service and quality assurance, but clinical judgment remains essential. Device registration or power status alone is not a patient outcome.",
      "prompt": "Why should service metrics be interpreted with clinical context?",
      "answer": "Numerical activity counts may not reflect care quality or suitability."
     }
    ]
   },
   {
    "id": "health-m12",
    "level": 8,
    "title": "Biomedical equipment maintenance",
    "lessons": [
     {
      "id": "health-l14",
      "level": 8,
      "title": "Biomedical equipment maintenance",
      "text": "Biomedical technicians and approved service organizations verify equipment condition, safety and specified performance. Preventive and corrective maintenance have different purposes. Documentation, approved test methods, manufacturer support and qualified acceptance preserve equipment stewardship. Never modify clinical equipment based on educational examples.",
      "prompt": "Why distinguish preventive service from performance inspection?",
      "answer": "One aims to maintain condition; inspection evaluates specific current evidence."
     }
    ]
   },
   {
    "id": "health-m13",
    "level": 9,
    "title": "Healthcare lifecycle economics",
    "lessons": [
     {
      "id": "health-l15",
      "level": 9,
      "title": "Healthcare lifecycle economics",
      "text": "Costs include procurement, installation, training, consumables, testing, maintenance, software support, workforce and disposal. A comparison must respect required clinical function and regulatory criteria. Qualified supplier quotations and acceptance plans determine actual project cost and schedule. Financial benefit cannot replace patient safety.",
      "prompt": "Why might low purchase price lead to high total ownership cost?",
      "answer": "Consumables, service, training, energy and support costs may be substantial."
     }
    ]
   },
   {
    "id": "health-m14",
    "level": 10,
    "title": "Public health preparedness and clinical continuity",
    "lessons": [
     {
      "id": "health-l16",
      "level": 10,
      "title": "Public health preparedness and clinical continuity",
      "text": "Healthcare service continuity balances patient care, workforce, supplies, facilities and quality assurance. Natural events and routine failures require approved preparedness and accountable exercises. Return-to-service decisions must be clinically and technically qualified. A continuity report identifies evidence, responsibilities and improvements.",
      "prompt": "What qualifies a service as recovered?",
      "answer": "Verified accepted clinical service, rather than merely functioning hardware."
     }
    ]
   },
   {
    "id": "health-m15",
    "level": 11,
    "title": "Regulation, clinical management and public accountability",
    "lessons": [
     {
      "id": "health-l17",
      "level": 11,
      "title": "Regulation, clinical management and public accountability",
      "text": "Healthcare providers work with clinicians, biomedical engineers, regulators, suppliers and quality teams. Applicable standards depend on jurisdiction and clinical service. Privacy, product quality, acceptable use and qualified maintenance require documented responsibility. Verify current rules with authoritative authorities.",
      "prompt": "Why separate biomedical engineering responsibility from clinical decision authority?",
      "answer": "They concern different professional competences and accountable decisions."
     }
    ]
   },
   {
    "id": "health-m16",
    "level": 12,
    "title": "Advanced healthcare engineering capstone",
    "lessons": [
     {
      "id": "health-l18",
      "level": 12,
      "title": "Advanced healthcare engineering capstone",
      "text": "Prepare a fictional simulation-lab equipment procurement and acceptance plan. Explain the device's physical principle, measurement uncertainty, material considerations, approved training, lifecycle cost and verification. Distinguish engineering support from clinical judgment, and state what evidence is missing.",
      "prompt": "What should a technically informed executive never infer from a single device reading?",
      "answer": "A complete clinical diagnosis or guaranteed patient safety."
     }
    ]
   }
  ]
 },
 {
  "id": "risk",
  "title": "Professional infrastructure risk management",
  "short": "Risk management",
  "sub": "Executive governance, cost, continuity and assurance",
  "count": 20,
  "lab": "cost",
  "metric": "Operational resilience · accountable improvements",
  "sources": [
   [
    "Ready.gov · Business continuity plan",
    "https://www.ready.gov/sites/default/files/2020-03/business-continuity-plan.pdf"
   ],
   [
    "Continuity Guidance Circular · training and exercises",
    "https://www.ready.gov/sites/default/files/2020-03/continuity_guidance_circular.pdf"
   ]
  ],
  "reading": [
   [
    "Critical Infrastructure Security and Resilience: Theories, Methods, Tools and Technologies",
    "Part I governance and risk management"
   ],
   [
    "Protection of Civilian Infrastructure from Acts of Terrorism",
    "General risk management in natural and societal systems"
   ],
   [
    "Understanding, Assessing, and Responding to Terrorism",
    "General risk-management and continuity concepts (both editions)"
   ],
   [
    "21st Century Security and CPTED",
    "Building planning and standards of care"
   ],
   [
    "DGAP Policy Brief No. 35, November 2023",
    "High-level international policy and governance context"
   ],
   [
    "Critical Infrastructure Threats and Terrorism",
    "Historical background only; modern protective governance verified against current sources"
   ]
  ],
  "modules": [
   {
    "id": "risk-m1",
    "level": 1,
    "title": "Enterprise risk management: purpose and definitions",
    "lessons": [
     {
      "id": "risk-l1",
      "level": 1,
      "title": "Enterprise risk management: purpose and definitions",
      "text": "Risk concerns uncertainty affecting organizational objectives. A hazard is not identical to an outcome; controls are measures intended to manage uncertainty. Professional management identifies objectives, accountable decisions, evidence, residual uncertainty and review. Safety and legal responsibilities constrain acceptable decisions.",
      "prompt": "Why start with the service objective instead of a generic risk score?",
      "answer": "Risk is meaningful only relative to what the organization must achieve and protect."
     }
    ]
   },
   {
    "id": "risk-m2",
    "level": 1,
    "title": "Engineering reliability and availability",
    "lessons": [
     {
      "id": "risk-l2",
      "level": 1,
      "title": "Engineering reliability and availability",
      "text": "Reliability is the probability of performing a defined function under stated conditions. Availability concerns whether the service meets criteria over a measured interval. Failure and maintenance records support qualified assessment. Measures depend on boundaries, definitions and uncertainty; generic numerical assumptions are not evidence.",
      "prompt": "A fictional classroom service meets criteria 92 of 100 hours. Observed availability?",
      "answer": "92%; the criteria and interval must also be reported."
     }
    ]
   },
   {
    "id": "risk-m3",
    "level": 1,
    "title": "Risk evidence, uncertainty and probability",
    "lessons": [
     {
      "id": "risk-l3",
      "level": 1,
      "title": "Risk evidence, uncertainty and probability",
      "text": "Managers distinguish facts, assumptions and judgments. A probability estimate must state its population, evidence and limitations. Consequence descriptions identify effects on defined business objectives and safety without disclosing exploitable facility details. A matrix organizes conversation but does not make uncertainty disappear.",
      "prompt": "Why is a numerical risk score not inherently objective?",
      "answer": "Its inputs, definitions and evidence may involve judgment and uncertainty."
     }
    ]
   },
   {
    "id": "risk-m4",
    "level": 2,
    "title": "Responsible sourcing and supplier assurance",
    "lessons": [
     {
      "id": "risk-l4",
      "level": 2,
      "title": "Responsible sourcing and supplier assurance",
      "text": "A supply chain connects qualified materials, manufacturing, transportation and receiving. Supplier assurance evaluates quality, legal and commercial requirements, responsible sourcing, documentation and accountability. A supplier's promise is not the same as independent acceptance evidence. Buyers evaluate approved specifications and documented commitments.",
      "prompt": "What is the difference between a quotation and validated supplier performance?",
      "answer": "A quotation is a commercial proposal; performance needs appropriate evidence."
     }
    ]
   },
   {
    "id": "risk-m5",
    "level": 3,
    "title": "Quality management and procurement governance",
    "lessons": [
     {
      "id": "risk-l5",
      "level": 3,
      "title": "Quality management and procurement governance",
      "text": "Procurement governance defines requirements, evaluates qualified suppliers, manages approvals and records acceptance. Manufacturing quality covers material and process conformance, not simply on-time delivery. Traceability supports accountability. An approved change should identify scope, review, documentation and acceptance.",
      "prompt": "Why should a procurement decision specify acceptance criteria in advance?",
      "answer": "The organization must know what outcome and evidence it is buying."
     }
    ]
   },
   {
    "id": "risk-m6",
    "level": 4,
    "title": "Asset management and equipment stewardship",
    "lessons": [
     {
      "id": "risk-l6",
      "level": 4,
      "title": "Asset management and equipment stewardship",
      "text": "An authorized asset register identifies what an organization owns or stewards, its approved specification, responsible owner and relevant service documentation. Asset management balances performance, cost, condition and accountability throughout lifecycle. Real asset and maintenance records remain controlled by the organization.",
      "prompt": "Why link records to a responsible owner?",
      "answer": "Ownership supports authorization, maintenance, review and accountability."
     }
    ]
   },
   {
    "id": "risk-m7",
    "level": 5,
    "title": "Service objectives and business impact analysis",
    "lessons": [
     {
      "id": "risk-l7",
      "level": 5,
      "title": "Service objectives and business impact analysis",
      "text": "Business impact analysis starts with agreed organizational service objectives, stakeholder obligations and evidence of business consequences. Authorized owners establish continuity requirements and acceptable performance based on verified organizational records. A teaching exercise should use fictional service descriptions and avoid real facility target ranking.",
      "prompt": "Why must service criteria be agreed before a recovery exercise?",
      "answer": "Without them, success cannot be consistently evaluated."
     }
    ]
   },
   {
    "id": "risk-m8",
    "level": 5,
    "title": "Business continuity and disaster recovery",
    "lessons": [
     {
      "id": "risk-l8",
      "level": 5,
      "title": "Business continuity and disaster recovery",
      "text": "Business continuity is the ability to sustain or resume defined organizational functions; disaster recovery addresses restoration of specified resources and technology. Plans identify approved responsibilities, training, communication and verification. Exercises test selected assumptions rather than guarantee performance.",
      "prompt": "What is the distinction between technology recovery and business continuity?",
      "answer": "Technology recovery is a supporting capability; continuity concerns the overall business service."
     }
    ]
   },
   {
    "id": "risk-m9",
    "level": 6,
    "title": "Constructing an assurance program",
    "lessons": [
     {
      "id": "risk-l9",
      "level": 6,
      "title": "Constructing an assurance program",
      "text": "A programme defines scope, authority, requirements, responsibilities, evidence and review. Establish approved procedures, competent ownership, quality criteria and governance. Commissioning-like acceptance checks whether arrangements meet intended objectives. Improvements are tracked and independently verified where appropriate.",
      "prompt": "What must be established before a performance audit?",
      "answer": "The criteria, scope, evidence requirements and responsible authority."
     }
    ]
   },
   {
    "id": "risk-m10",
    "level": 7,
    "title": "Operational resilience and service measures",
    "lessons": [
     {
      "id": "risk-l10",
      "level": 7,
      "title": "Operational resilience and service measures",
      "text": "Operational resilience combines preparation, adaptive capacity, qualified response and verified recovery. Performance measures must reflect agreed service quality rather than count activities. A restoration claim should identify the service criteria, observation period and verified observations. Exercises are useful evidence but have limitations.",
      "prompt": "Why might an exercise completion count obscure actual readiness?",
      "answer": "Completion is an activity count, not proof of service performance."
     }
    ]
   },
   {
    "id": "risk-m11",
    "level": 7,
    "title": "Protective security governance and personnel",
    "lessons": [
     {
      "id": "risk-l11",
      "level": 7,
      "title": "Protective security governance and personnel",
      "text": "Protective security governance establishes policy, roles, lawful authorization, qualified training, incident reporting, oversight and review. Personnel and contractor security emphasizes appropriate screening under applicable law, privacy and accountability, consistent training and reporting channels. Avoid using personal information outside authorized purposes.",
      "prompt": "What distinguishes a policy statement from verified control assurance?",
      "answer": "Assurance requires competent evidence that the policy's intended function is implemented and evaluated."
     }
    ]
   },
   {
    "id": "risk-m12",
    "level": 8,
    "title": "Maintenance governance and assurance evidence",
    "lessons": [
     {
      "id": "risk-l12",
      "level": 8,
      "title": "Maintenance governance and assurance evidence",
      "text": "Management reviews documented condition and maintenance performance against qualified requirements. Distinguish inspection completion from verified condition and approved serviceability. Corrective work should be authorized, assigned and accepted. A risk professional asks for supporting evidence rather than making specialist engineering diagnoses.",
      "prompt": "What should management request after an authorized maintenance intervention?",
      "answer": "Documented work, qualified acceptance results, accountable ownership and remaining issues."
     }
    ]
   },
   {
    "id": "risk-m13",
    "level": 8,
    "title": "Exercise evaluation and continuous improvement",
    "lessons": [
     {
      "id": "risk-l13",
      "level": 8,
      "title": "Exercise evaluation and continuous improvement",
      "text": "A tabletop exercise uses a fictional or authorized scenario to test roles and decision processes. Identify versioned objectives, observations, expected evidence and measurable follow-up actions. A record should distinguish what participants did, what was demonstrated and what remains untested. Follow-up verifies closure.",
      "prompt": "Why document an exercise limitation?",
      "answer": "The exercise establishes selected findings, not proof of universal preparedness."
     }
    ]
   },
   {
    "id": "risk-m14",
    "level": 9,
    "title": "Capital expenditure planning and lifecycle cost",
    "lessons": [
     {
      "id": "risk-l14",
      "level": 9,
      "title": "Capital expenditure planning and lifecycle cost",
      "text": "A capital project is evaluated over an explicit horizon with applicable costs, service outcomes, safety requirements and uncertainty. Purchase, installation, operations, maintenance and end-of-life costs may be included. Discounting converts future values to present values under stated assumptions. Actual estimates require qualified quotations.",
      "prompt": "Two fictional training tools cost $200 upfront + $50/year and $320 + $20/year over 5 years. Undiscounted totals?",
      "answer": "$450 and $420, before unstated costs; compare like services."
     }
    ]
   },
   {
    "id": "risk-m15",
    "level": 9,
    "title": "Insurance and commercial financial risk",
    "lessons": [
     {
      "id": "risk-l15",
      "level": 9,
      "title": "Insurance and commercial financial risk",
      "text": "Insurance can transfer defined financial consequences according to policy terms, exclusions and conditions. It does not eliminate physical hazards or guarantee business recovery. Contracts allocate responsibilities and commercial obligations. Legal and insurance professionals verify applicable terms; executives integrate them with actual resilience evidence.",
      "prompt": "Why is insurance not a substitute for continuity planning?",
      "answer": "Financial transfer does not automatically restore physical or business service."
     }
    ]
   },
   {
    "id": "risk-m16",
    "level": 10,
    "title": "Crisis management and recovery governance",
    "lessons": [
     {
      "id": "risk-l16",
      "level": 10,
      "title": "Crisis management and recovery governance",
      "text": "A crisis-management programme defines responsible leadership, verified information, authorized communication, decisions and escalation under approved procedures. Recovery governance checks defined service outcomes and assigns corrective actions. Communication should avoid unsupported speculation and protect sensitive information.",
      "prompt": "What belongs in an early executive report?",
      "answer": "Confirmed facts, known limitations, immediate service objective, accountable decisions and next review."
     }
    ]
   },
   {
    "id": "risk-m17",
    "level": 10,
    "title": "Natural hazards and all-hazards preparedness",
    "lessons": [
     {
      "id": "risk-l17",
      "level": 10,
      "title": "Natural hazards and all-hazards preparedness",
      "text": "Organizations consider weather, environmental events, accidental failures and other relevant uncertainties using validated evidence. Planning involves competent authorities, workforce readiness, safety, communication and exercises. General hazard education is distinct from predicting real asset-specific weaknesses or operational disruption effects.",
      "prompt": "Why is an all-hazards approach useful?",
      "answer": "Shared preparedness, roles and recovery assurance can support multiple kinds of events."
     }
    ]
   },
   {
    "id": "risk-m18",
    "level": 11,
    "title": "Corporate intelligence and information governance",
    "lessons": [
     {
      "id": "risk-l18",
      "level": 11,
      "title": "Corporate intelligence and information governance",
      "text": "Professional intelligence management collects lawfully obtained information for defined business decisions. Evaluate source reliability, corroboration, recency, uncertainty and privacy. Separate observations from inference and assign review responsibilities. Do not distribute sensitive asset details or personal data outside authorized governance.",
      "prompt": "Why label inference separately from a confirmed fact?",
      "answer": "It helps readers assess confidence and avoid treating assumptions as evidence."
     }
    ]
   },
   {
    "id": "risk-m19",
    "level": 11,
    "title": "Regulatory compliance and executive reporting",
    "lessons": [
     {
      "id": "risk-l19",
      "level": 11,
      "title": "Regulatory compliance and executive reporting",
      "text": "A compliance programme identifies applicable requirements, competent ownership, evidence, reporting and corrective action. Requirements change over time and must be verified with authorities and counsel. Executives need concise findings, implications, uncertainty and accountable next steps, not unsupported assurances.",
      "prompt": "What should an executive briefing include when data are incomplete?",
      "answer": "Known facts, limitations, service objective, decision required and next steps."
     }
    ]
   },
   {
    "id": "risk-m20",
    "level": 12,
    "title": "Professional capstone: assurance and resilience",
    "lessons": [
     {
      "id": "risk-l20",
      "level": 12,
      "title": "Professional capstone: assurance and resilience",
      "text": "Prepare a briefing for a fictional training business: define a service objective, explain engineering concepts, compare two benign lifecycle cost options, specify evidence and propose an exercise. Identify uncertainty, professional responsibilities and qualified review. Communicate with engineers, operations and executives without presenting unsupported technical judgments.",
      "prompt": "What makes the capstone professionally defensible?",
      "answer": "Clear objectives, evidence, defined measures, transparent assumptions and accountable actions."
     }
    ]
   }
  ]
 }
];
window.LEVELS10=["Fundamentals","Materials","Manufacturing","Equipment","Systems engineering","Construction","Operations","Maintenance","Economics","Reliability and resilience","Industry management","Advanced engineering"];
