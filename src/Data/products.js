// Exact Media Paths (Public Folder)
const aaryaDefence = "/powerimage/defence.JPG";
const shoonyaAvkashImg = "/powerimage/shoonya avkash1.JPG";
const shoonyaAvkashVideo = "/powerimage/shoonya avkash.MP4";
const muktiVehicle = "/powerimage/mukti-vehicle.jpg";
const bhaktiFront = "/powerimage/bhakti-front.jpg";
const sohamControl = "/powerimage/soham-control.jpg";

export const productsData = [
  {
    id: 'aarya',
    category: 'aerospace',
    categoryLabel: 'Aerospace & Defense',
    title: 'AARYA — Hybrid Hydrogen Fuel-Cell VTOL UAV',
    tagline: 'Hydrogen storage • PEM fuel cell • VTOL pusher propulsion • Telemetry',
    desc: 'AARYA is an indigenous hybrid hydrogen fuel-cell UAV being developed to address a critical limitation of conventional battery-powered drones-restricted endurance and operational range, particularly during long-duration surveillance, reconnaissance and remote-area missions. The platform combines two complementary energy systems: an onboard battery and BMS power two VTOL rotors for vertical take-off and landing, while hydrogen stored in a lightweight composite cylinder supplies a PEM fuel cell that powers the rear propulsion motor and pusher propeller for efficient forward cruise. The compact aircraft is being engineered within a 2 m × 2 m × 2 m envelope using a biomimetic blended-wing aerodynamic philosophy and incorporates hydrogen flow and safety controls, GPS/GNSS, flight control, onboard sensors, IoT-based diagnostics and telemetry. A ground-control station incorporating a Digital Twin of AARYA is intended to provide mission visualization, operating-data analysis and real-time system-health monitoring. The platform represents a technology-development pathway toward longer-endurance, low-emission and intelligent unmanned platforms for ISR, border and coastal surveillance, infrastructure monitoring, disaster response and operations in difficult terrain.',
    img: aaryaDefence
  },
  {
    id: 'soham',
    category: 'hydrogen',
    categoryLabel: 'Green Hydrogen Systems',
    title: 'SOHAM — Decentralized Hydrogen Generation System',
    tagline: 'On-demand hydrogen • Process automation • Purification • Safety • IoT',
    desc: 'SOHAM is an indigenous, automated hydrogen-generation platform being developed to address a fundamental challenge in the emerging hydrogen economy-hydrogen is difficult and costly to transport and store, creating a need for safe, compact and decentralized production close to the point of consumption. SOHAM demonstrates Aaryans alternative chemical-reaction-based approach to on-demand hydrogen generation, using a controlled reaction system integrated with automated feedstock management, reactor instrumentation, gas purification, drying, process monitoring and hydrogen handling. The technology is being developed toward a 100 kg/day modular commercial platform, while the unit displayed at the exhibition represents the engineering development and demonstration stage of this larger system. The platform incorporates PLC-based automation, temperature and pressure monitoring, controlled reactant dosing, hydrogen purification, safety interlocks, emergency shutdown and IoT-enabled operating-data acquisition, creating the foundation for future predictive control and Digital Twin integration. SOHAM explores modular hydrogen production at industrial facilities, research centres, remote locations, demonstration facilities and other distributed points of use, bringing together chemical engineering, automation, hydrogen purification, process safety and digital intelligence.',
    img: sohamControl
  },
  {
    id: 'mukti',
    category: 'hydrogen',
    categoryLabel: 'Green Hydrogen Systems',
    title: 'MUKTI — Mobile Green Hydrogen Demonstration & Learning Vehicle',
    tagline: 'Lab on Wheels • Electrolysis • Storage & Dispensing • Fuel Cell',
    desc: 'MUKTI is a mobile technology demonstrator created to make the green-hydrogen economy visible, understandable and accessible. The platform begins with sustainability at its foundation-a conventional diesel vehicle has been retrofitted and converted into an electric vehicle, demonstrating how existing mobility assets can be given a cleaner second life instead of being discarded. MUKTI then demonstrates the complete hydrogen value chain through onboard green-hydrogen production using electrolysis, hydrogen handling and storage, controlled fuel dispensing, and hydrogen-based electricity generation through a fuel cell. Beyond technology demonstration, MUKTI functions as a "Lab on Wheels", taking practical hydrogen education directly to schools, colleges, universities, industries, exhibitions and communities. Visitors can follow the journey from renewable electricity → electrolysis → hydrogen production → storage dispensing → fuel cell → electricity. By integrating electric-vehicle retrofitting, renewable energy, hydrogen production, hydrogen safety, dispensing, fuel-cell power generation and hands-on education within a single mobile platform, MUKTI provides a practical learning environment for India emerging hydrogen economy.',
    img: muktiVehicle
  },
  {
    id: 'bhakti',
    category: 'mobility',
    categoryLabel: 'Clean Mobility',
    title: 'BHAKTI — Hydrogen-Assisted Dual-Fuel Mobility System',
    tagline: 'Hydrogen blending • Pressure regulation • Controls • TRINETRA Layered Safety',
    desc: 'BHAKTI is an indigenous hydrogen-assisted dual-fuel vehicle technology being developed around a practical question: instead of waiting for an entirely new hydrogen-vehicle ecosystem to emerge, can hydrogen begin contributing to cleaner mobility by supplementing the conventional fuel already used by existing vehicles? The project explores the controlled blending of hydrogen with petrol in an internal-combustion engine, allowing the conventional fuel system to remain available while hydrogen contributes to the combustion process. BHAKTI integrates hydrogen storage, pressure regulation, controlled hydrogen flow, air-fuel-hydrogen management, engine operating controls, sensors and electronic monitoring into a retrofit-oriented dual-fuel architecture. A major differentiator is TRINETRA - the Layered Hydrogen Safety System, conceived around multiple independent layers of protection. The architecture combines hydrogen containment and pressure control, reverse-flow/flashback protection, hydrogen leak and abnormal-condition detection, intelligent monitoring and warning, and automatic isolation/emergency shutdown. The project provides a technology-development pathway for studying hydrogen-assisted combustion, retrofit engineering, emissions reduction, vehicle safety and intelligent hydrogen controls.',
    img: bhaktiFront
  },
  {
    id: 'shoonya',
    category: 'aerospace',
    categoryLabel: 'Aerospace & Defense',
    title: 'SHOONYA AVKASH (L) — Space Debris Detection, Capture & Sustainable-Space R&D Platform',
    tagline: 'Debris detection • Sensing • Capture concepts • Automation • Space sustainability',
    desc: 'SHOONYA AVKASH (L) is an indigenous space-debris research and educational demonstration platform being developed to address the growing challenge of non-functional satellites, spent rocket components and fragments in Earth orbit. The platform transforms this complex orbital problem into a physical experimental environment, using an 8 ft × 8 ft controlled cubical test space in which representative satellite models and simulated debris can be used to investigate detection, localization, approach and capture concepts. The R&D platform explores technologies including LiDAR/vision-based debris identification and position estimation, controlled pneumatic deployment mechanisms, net-based capture for non-magnetic objects, magnetic capture concepts for suitable metallic debris, sensing, automation and intelligent control. The project is intentionally positioned as an educational and technology-development testbed rather than an orbital-ready debris-removal spacecraft, creating a practical pathway from ground simulation detection → tracking capture experiments → autonomous control → future microgravity/space validation. SHOONYA AVKASH combines space sustainability, robotics, sensing, AI, automation and capture engineering to support hands-on learning and technology development for future space infrastructure.',
    img: shoonyaAvkashImg,
    video: shoonyaAvkashVideo
  }
];