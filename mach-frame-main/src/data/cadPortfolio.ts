export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: string;
  software: string;
  complexity: string;
  client?: string;
  year: number;
  duration: string;
  challenges: string[];
  outcomes: string[];
  technologies: string[];
  imageUrl?: string;
  modelUrl?: string;
  featured: boolean;
  status: 'published' | 'draft';
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "aerospace-turbine-1",
    title: "Advanced Turbine Blade Assembly",
    description: "High-performance turbine blade design optimized for aerospace applications with advanced cooling channels and aerodynamic efficiency.",
    category: "Aerospace",
    software: "CATIA V5",
    complexity: "Expert",
    client: "Aerospace Technologies Inc.",
    year: 2024,
    duration: "4 months",
    challenges: [
      "Complex internal cooling channel geometry",
      "Material stress optimization under high temperatures",
      "Manufacturing feasibility constraints"
    ],
    outcomes: [
      "15% improvement in thermal efficiency",
      "Reduced manufacturing costs by 8%",
      "Successfully passed all stress tests"
    ],
    technologies: ["CATIA V5", "ANSYS CFD", "Finite Element Analysis", "3D Printing"],
    featured: true,
    status: 'published'
  },
  {
    id: "mechanical-gearbox-2",
    title: "Precision Planetary Gearbox",
    description: "Compact planetary gearbox design for robotic applications requiring high torque transmission and minimal backlash.",
    category: "Mechanical",
    software: "SolidWorks",
    complexity: "Advanced",
    client: "RoboTech Solutions",
    year: 2023,
    duration: "3 months",
    challenges: [
      "Achieving minimal backlash requirements",
      "Compact design constraints",
      "Long-term durability testing"
    ],
    outcomes: [
      "Achieved 0.02° backlash specification",
      "30% more compact than previous design",
      "Exceeded 1M cycle durability test"
    ],
    technologies: ["SolidWorks", "Motion Analysis", "GD&T", "CNC Machining"],
    featured: true,
    status: 'published'
  },
  {
    id: "propulsion-nozzle-3",
    title: "Variable Geometry Nozzle",
    description: "Adaptive nozzle design for rocket propulsion systems with variable throat area for optimal performance across flight regimes.",
    category: "Propulsion",
    software: "Inventor",
    complexity: "Expert",
    year: 2023,
    duration: "6 months",
    challenges: [
      "High-temperature material selection",
      "Complex actuation mechanism",
      "Thermal expansion management"
    ],
    outcomes: [
      "12% thrust efficiency improvement",
      "Successful hot-fire testing completed",
      "Patent application filed"
    ],
    technologies: ["Inventor", "Thermal Analysis", "CFD Simulation", "Advanced Materials"],
    featured: false,
    status: 'published'
  },
  {
    id: "automotive-suspension-4",
    title: "Multi-Link Suspension System",
    description: "Advanced multi-link rear suspension design for high-performance vehicles with active damping control.",
    category: "Automotive",
    software: "CATIA V5",
    complexity: "Advanced",
    client: "Performance Auto Group",
    year: 2024,
    duration: "5 months",
    challenges: [
      "Kinematic optimization for handling",
      "Weight reduction requirements",
      "Integration with electronic systems"
    ],
    outcomes: [
      "20% improvement in cornering performance",
      "15kg weight reduction achieved",
      "Seamless ECU integration"
    ],
    technologies: ["CATIA V5", "Adams Car", "Finite Element Analysis", "Control Systems"],
    featured: false,
    status: 'published'
  }
];

export const adminCredentials = {
  username: "admin",
  password: "portfolio2024"
};
