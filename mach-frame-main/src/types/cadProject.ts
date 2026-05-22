import { CADModel, ModelCategory } from '@/data/cadModels';

export interface CADProject {
  id: string;
  name: string;
  description: string;
  folderPath: string;
  coverImage?: string;
  coverGlbUrl?: string;
  coverFilename?: string;
  finalAssemblyLabel?: string;
  /** Optional per-component metadata loaded from description.json */
  componentMeta?: Record<string, { title?: string; description?: string; category?: string }>;
}

export interface ProjectWithModels extends CADProject {
  models: CADModel[];
  loading: boolean;
  error: string | null;
}
