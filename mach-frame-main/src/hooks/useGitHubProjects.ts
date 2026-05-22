import { useEffect, useState } from 'react';
import { CADProject } from '@/types/cadProject';

const GITHUB_BASE_URL = 'https://api.github.com/repos/Saravana-SK-17/CAD_models/contents';

interface GitHubEntry {
  name: string;
  path: string;
  type: 'file' | 'dir';
  download_url: string | null;
}

const SYSTEM_FOLDERS = new Set([
  '.git', '.github', '.vscode', '.idea', 'node_modules', '__pycache__',
]);

const isSystemFolder = (name: string) =>
  name.startsWith('.') || SYSTEM_FOLDERS.has(name);

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const titleize = (s: string) =>
  s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

const fetchJson = async <T,>(url: string): Promise<T> => {
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${url}`);
  return res.json();
};

const fetchText = async (url: string): Promise<string> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed ${res.status}`);
  return res.text();
};

/**
 * Scans the root of the CAD_models repo and builds a CADProject for every
 * sub-folder. For each project folder it locates a "Cover model" sub-folder
 * (case-insensitive) and uses the first .glb inside as the project thumbnail.
 * Looks for description.json or README.md to provide the project description
 * and optional per-component metadata.
 */
export const useGitHubProjects = () => {
  const [projects, setProjects] = useState<CADProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        setLoading(true);
        setError(null);

        const root = await fetchJson<GitHubEntry[]>(GITHUB_BASE_URL);
        const folders = root.filter(
          (e) => e.type === 'dir' && !isSystemFolder(e.name),
        );

        const built = await Promise.all(
          folders.map(async (folder): Promise<CADProject> => {
            const folderApi = `${GITHUB_BASE_URL}/${encodeURIComponent(folder.name)}`;
            let entries: GitHubEntry[] = [];
            try {
              entries = await fetchJson<GitHubEntry[]>(folderApi);
            } catch (e) {
              console.warn(`Failed to read folder ${folder.name}`, e);
            }

            // Cover model lookup
            const coverDir = entries.find(
              (e) => e.type === 'dir' && e.name.toLowerCase() === 'cover model',
            );
            let coverGlbUrl: string | undefined;
            let coverFilename: string | undefined;
            if (coverDir) {
              try {
                const coverEntries = await fetchJson<GitHubEntry[]>(
                  `${GITHUB_BASE_URL}/${encodeURIComponent(folder.name)}/${encodeURIComponent(coverDir.name)}`,
                );
                const coverFile = coverEntries.find(
                  (e) => e.type === 'file' && e.name.toLowerCase().endsWith('.glb'),
                );
                if (coverFile?.download_url) {
                  coverGlbUrl = coverFile.download_url;
                  coverFilename = coverFile.name;
                }
              } catch (e) {
                console.warn(`Failed to read cover folder for ${folder.name}`, e);
              }
            }

            // Fallback: single root .glb (e.g. cad_model.glb) as cover
            if (!coverGlbUrl) {
              const rootGlbs = entries.filter(
                (e) => e.type === 'file' && e.name.toLowerCase().endsWith('.glb'),
              );
              if (rootGlbs.length === 1 && rootGlbs[0].download_url) {
                coverGlbUrl = rootGlbs[0].download_url;
                coverFilename = rootGlbs[0].name;
              }
            }

            // Description: description.json > README.md > generic fallback
            let description = `3D model collection for ${titleize(folder.name)}, designed in SolidWorks.`;
            let componentMeta: CADProject['componentMeta'];

            const descJson = entries.find(
              (e) => e.type === 'file' && e.name.toLowerCase() === 'description.json',
            );
            const readme = entries.find(
              (e) => e.type === 'file' && e.name.toLowerCase() === 'readme.md',
            );

            if (descJson?.download_url) {
              try {
                const text = await fetchText(descJson.download_url);
                const parsed = JSON.parse(text);
                if (typeof parsed?.description === 'string') description = parsed.description;
                if (parsed?.components && typeof parsed.components === 'object') {
                  componentMeta = parsed.components;
                }
              } catch (e) {
                console.warn(`Bad description.json in ${folder.name}`, e);
              }
            } else if (readme?.download_url) {
              try {
                const text = await fetchText(readme.download_url);
                // Use first non-heading paragraph as description
                const firstPara = text
                  .split(/\r?\n\r?\n/)
                  .map((b) => b.trim())
                  .find((b) => b && !b.startsWith('#'));
                if (firstPara) description = firstPara.replace(/\n/g, ' ');
              } catch (e) {
                console.warn(`Failed to read README for ${folder.name}`, e);
              }
            }

            return {
              id: slugify(folder.name),
              name: titleize(folder.name),
              description,
              folderPath: folder.name,
              coverGlbUrl,
              coverFilename,
              componentMeta,
              finalAssemblyLabel: `${titleize(folder.name)} — Final Assembly`,
            };
          }),
        );

        if (!cancelled) setProjects(built);
      } catch (err) {
        console.error('Failed to load CAD projects from GitHub', err);
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load projects');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return { projects, loading, error };
};