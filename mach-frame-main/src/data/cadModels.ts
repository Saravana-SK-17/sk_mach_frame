export type ModelCategory = 'all' | 'engine-components' | 'assemblies' | 'concept-designs';

export interface CADModel {
  id: string;
  title: string;
  subtitle: string; // Engineering context sentence
  description: string;
  highlights: string[];
  tags: string[];
  category: ModelCategory;
  designType: 'Concept Design' | 'Academic Project' | 'Production Reference';
  glbUrl: string;
  posterUrl?: string;
}

export const modelCategories: { id: ModelCategory; label: string }[] = [
  { id: 'all', label: 'All Models' },
  { id: 'engine-components', label: 'Engine Components' },
  { id: 'assemblies', label: 'Assemblies' },
  { id: 'concept-designs', label: 'Concept Designs' },
];

export const cadModels: CADModel[] = [
  {
    id: "inline-4-cylinder-block",
    title: "Inline 4-Cylinder Engine Block",
    subtitle: "Designed to practice internal flow integration, cooling channel routing, and GD&T application for manufacturability.",
    description: "A concept engine block modeled in SolidWorks to explore the geometric complexity of automotive powertrains.",
    highlights: [
      "Inline 4-cylinder layout with integrated mounting features",
      "Water jacket geometry for thermal management",
      "Oil gallery routing for lubrication system design",
      "Bore tolerances specified at ±0.01mm for fit accuracy",
      "GD&T annotations applied per ASME Y14.5 standards"
    ],
    tags: ["SolidWorks", "Engine Design", "GD&T"],
    category: 'engine-components',
    designType: 'Concept Design',
    glbUrl: "https://saravana-sk-17.github.io/CAD_models/models/27_cylinder_block.glb"
  },
  {
    id: "cylinder-head",
    title: "Cylinder Head Assembly",
    subtitle: "Modeled to study valve train geometry, port flow optimization, and combustion chamber design principles.",
    description: "A concept cylinder head designed in SolidWorks to understand the integration of intake/exhaust ports with valve mechanisms.",
    highlights: [
      "Intake and exhaust port geometry for airflow optimization",
      "Valve seat positioning and combustion chamber shaping",
      "Coolant passage integration for thermal management",
      "Head gasket mating surface with bolt pattern layout",
      "Spark plug boss placement for ignition access"
    ],
    tags: ["SolidWorks", "Engine Design", "Combustion"],
    category: 'engine-components',
    designType: 'Concept Design',
    glbUrl: "https://saravana-sk-17.github.io/CAD_models/models/28_cylinder_head.glb"
  }
];
