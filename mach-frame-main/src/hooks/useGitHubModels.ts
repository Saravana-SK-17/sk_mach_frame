import { useState, useEffect } from 'react';
import { CADModel, ModelCategory } from '@/data/cadModels';
import { CADProject } from '@/types/cadProject';

const GITHUB_BASE_URL = 'https://api.github.com/repos/Saravana-SK-17/CAD_models/contents';

// Metadata for known models - add entries here for custom titles/descriptions
const modelMetadata: Record<string, Partial<CADModel>> = {
  // Sub-Assemblies
  'cylinder_block_assembly.glb': {
    title: "Inline 4-Cylinder Engine Block",
    subtitle: "Designed to practice complex feature integration, cooling water jacket routing, and internal lubrication galleries. Maintained tight bore tolerances (±0.01 mm) across piston cylinders to ensure proper fit accuracy.",
    description: "Sub-assembly modeled in SolidWorks as part of the V12 engine design.",
    highlights: [],
    tags: ["SolidWorks", "Sub-Assembly"],
    category: 'assemblies' as ModelCategory,
    designType: 'Concept Design',
  },
  'cylinder_head_assembly.glb': {
    title: "Cylinder Head Assembly",
    subtitle: "Modeled to study dual-overhead valvetrain geometry, intake and exhaust port flow paths, and spark plug boss placement.",
    description: "Sub-assembly modeled in SolidWorks as part of the V12 engine design.",
    highlights: [],
    tags: ["SolidWorks", "Sub-Assembly"],
    category: 'assemblies' as ModelCategory,
    designType: 'Concept Design',
  },
  'blower_assembly.glb': {
    title: "Blower & Supercharger Assembly",
    subtitle: "Modeled a positive-displacement twin-screw supercharger layout, detailing the rotor profiles, timing gear clearance, and main housing assembly.",
    description: "Sub-assembly modeled in SolidWorks as part of the V12 engine design.",
    highlights: [],
    tags: ["SolidWorks", "Sub-Assembly"],
    category: 'assemblies' as ModelCategory,
    designType: 'Concept Design',
  },
  'piston_assembly.glb': {
    title: "Piston & Connecting Rod Assembly",
    subtitle: "Complete power-transmission stack combining the piston head, oil and compression rings, gudgeon pin, connecting rod, and split-bearing cap assemblies.",
    description: "Sub-assembly modeled in SolidWorks as part of the V12 engine design.",
    highlights: [],
    tags: ["SolidWorks", "Sub-Assembly"],
    category: 'assemblies' as ModelCategory,
    designType: 'Concept Design',
  },
  'belt__guide_assembly.glb': {
    title: "Belt Guide Assembly",
    subtitle: "Front-engine accessory drive layout detailing the bracket geometry, tensioner idlers, belt pulleys, and structural mounting points.",
    description: "Sub-assembly modeled in SolidWorks as part of the V12 engine design.",
    highlights: [],
    tags: ["SolidWorks", "Sub-Assembly"],
    category: 'assemblies' as ModelCategory,
    designType: 'Concept Design',
  },
  // Individual Components
  '11_crankshaft.glb': {
    title: "Crankshaft",
    subtitle: "High-precision multi-journal crankshaft modeled to balance reciprocating piston loads.",
    description: "Individual component modeled in SolidWorks.",
    highlights: [],
    tags: ["SolidWorks", "Engine Component"],
    category: 'engine-components' as ModelCategory,
    designType: 'Concept Design',
  },
  '07_camshaft.glb': {
    title: "Camshaft",
    subtitle: "Detailed intake and exhaust valve lobe profiles designed to manage valvetrain timing events.",
    description: "Individual component modeled in SolidWorks.",
    highlights: [],
    tags: ["SolidWorks", "Engine Component"],
    category: 'engine-components' as ModelCategory,
    designType: 'Concept Design',
  },
  '29_exhaust_manifold.glb': {
    title: "Exhaust Manifold",
    subtitle: "Form-fitting 6-into-1 exhaust runner geometry optimized for sweeping clearance within the engine bay constraints.",
    description: "Individual component modeled in SolidWorks.",
    highlights: [],
    tags: ["SolidWorks", "Engine Component"],
    category: 'engine-components' as ModelCategory,
    designType: 'Concept Design',
  },
  '15_intake_manifold.glb': {
    title: "Intake Manifold",
    subtitle: "Central plenum design managing air distribution fields directly to the twin cylinder head banks.",
    description: "Individual component modeled in SolidWorks.",
    highlights: [],
    tags: ["SolidWorks", "Engine Component"],
    category: 'engine-components' as ModelCategory,
    designType: 'Concept Design',
  },
  'valve_assembly.glb': {
    title: "Valve, Valve Lock, & Retainer",
    subtitle: "Individual valvetrain hardware components modeled to evaluate spring retention and seating geometric fit.",
    description: "Individual component modeled in SolidWorks.",
    highlights: [],
    tags: ["SolidWorks", "Engine Component"],
    category: 'engine-components' as ModelCategory,
    designType: 'Concept Design',
  },
  '18_oil_pan.glb': {
    title: "Oil Pan",
    subtitle: "Deep-sump fluid reservoir designed for bottom-end containment and engine block sealing interfaces.",
    description: "Individual component modeled in SolidWorks.",
    highlights: [],
    tags: ["SolidWorks", "Engine Component"],
    category: 'engine-components' as ModelCategory,
    designType: 'Concept Design',
  },
};

// Generate a readable title from filename
const generateTitleFromFilename = (filename: string): string => {
  return filename
    .replace('.glb', '')
    .replace(/^\d+_/, '') // Remove leading numbers like "27_"
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

interface GitHubFile {
  name: string;
  path: string;
  type: string;
  download_url: string | null;
}

export const useGitHubModels = (project: CADProject) => {
  const [models, setModels] = useState<CADModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        setLoading(true);
        setError(null);

        const apiUrl = `${GITHUB_BASE_URL}/${encodeURIComponent(project.folderPath)}`;
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch models: ${response.status}`);
        }

        const files: GitHubFile[] = await response.json();
        
        // Filter only .glb files
        const glbFiles = files.filter(file => 
          file.type === 'file' &&
          file.name.endsWith('.glb') &&
          file.name !== project.coverFilename
        );

        // Map to CADModel format
        const cadModels: CADModel[] = glbFiles.map((file) => {
          const metadata = modelMetadata[file.name];
          const dynamicMeta = project.componentMeta?.[file.name];
          const id = `${project.id}-${file.name.replace('.glb', '').toLowerCase().replace(/_/g, '-')}`;
          
          return {
            id,
            title: dynamicMeta?.title || metadata?.title || generateTitleFromFilename(file.name),
            subtitle: dynamicMeta?.description || metadata?.subtitle || "CAD model created in SolidWorks.",
            description: dynamicMeta?.description || metadata?.description || `A 3D model exported from SolidWorks.`,
            highlights: metadata?.highlights || ["3D CAD model", "SolidWorks design"],
            tags: metadata?.tags || ["SolidWorks", "CAD"],
            category: (dynamicMeta?.category as ModelCategory) || metadata?.category || 'concept-designs' as ModelCategory,
            designType: metadata?.designType || 'Concept Design',
            glbUrl: file.download_url || '',
          };
        });

        setModels(cadModels);
      } catch (err) {
        console.error('Error fetching models:', err);
        setError(err instanceof Error ? err.message : 'Failed to load models');
      } finally {
        setLoading(false);
      }
    };

    fetchModels();
  }, [project.id, project.folderPath]);

  return { models, loading, error };
};
