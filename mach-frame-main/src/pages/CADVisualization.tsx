import React, { useState } from 'react';
import { modelCategories, ModelCategory } from '@/data/cadModels';
import { useGitHubModels } from '@/hooks/useGitHubModels';
import { CADProject } from '@/types/cadProject';
import { useGitHubProjects } from '@/hooks/useGitHubProjects';
import { CADModelCard } from '@/components/CADModelCard';
import { ProjectCard } from '@/components/ProjectCard';
import { Box, Loader2, RefreshCw, ArrowLeft, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ProjectView: React.FC<{ project: CADProject; onBack: () => void }> = ({ project, onBack }) => {
  const [activeCategory, setActiveCategory] = useState<ModelCategory>('all');
  const { models, loading, error } = useGitHubModels(project);

  const filteredModels = activeCategory === 'all' 
    ? models 
    : models.filter(model => model.category === activeCategory);

  const getCategoryCount = (categoryId: ModelCategory) => {
    if (categoryId === 'all') return models.length;
    return models.filter(model => model.category === categoryId).length;
  };

  return (
    <>
      {/* Back Button & Header */}
      <div className="mb-8">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4 gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Button>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FolderOpen className="w-8 h-8 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              {project.name}
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {project.description}
          </p>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="w-12 h-12 animate-spin mb-4" />
          <p>Loading models from repository...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <Box className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-destructive mb-4">{error}</p>
          <Button 
            variant="outline" 
            onClick={() => window.location.reload()}
            className="gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </Button>
        </div>
      )}

      {/* Content */}
      {!loading && !error && (
        <>
          {/* Final Assembly */}
          {project.coverGlbUrl && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4 text-center">
                {project.finalAssemblyLabel ?? `${project.name} Final Assembly`}
              </h2>
              <div className="w-full h-[500px] bg-muted rounded-lg overflow-hidden border border-border">
                {/* @ts-ignore - model-viewer custom element */}
                <model-viewer
                  src={project.coverGlbUrl}
                  camera-controls
                  auto-rotate
                  shadow-intensity="1"
                  exposure="1"
                  style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
                />
              </div>
            </div>
          )}

          {models.length > 0 && (
            <>
              {/* Parts heading */}
              <h2 className="text-2xl font-semibold text-foreground mb-4 text-center">
                Parts
              </h2>

              {/* Category Filters */}
              <div className="flex flex-wrap justify-center gap-2 mb-10">
            {modelCategories.map((category) => {
              const count = getCategoryCount(category.id);
              return (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category.id)}
                  className="text-sm"
                  disabled={count === 0 && category.id !== 'all'}
                >
                  {category.label}
                  <span className="ml-2 text-xs opacity-70">({count})</span>
                </Button>
              );
            })}
              </div>

              {/* Models Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredModels.map((model) => (
                  <CADModelCard key={model.id} model={model} />
                ))}
              </div>

              {filteredModels.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                  <Box className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>No models in this category yet.</p>
                </div>
              )}
            </>
          )}
        </>
      )}
    </>
  );
};

const CADVisualization = () => {
  const [selectedProject, setSelectedProject] = useState<CADProject | null>(null);
  const { projects, loading: projectsLoading, error: projectsError } = useGitHubProjects();

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="container mx-auto px-4">
        {selectedProject ? (
          <ProjectView 
            project={selectedProject} 
            onBack={() => setSelectedProject(null)} 
          />
        ) : (
          <>
            {/* Projects Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Box className="w-8 h-8 text-primary" />
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  CAD Projects
                </h1>
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explore my mechanical design projects created in SolidWorks. Each folder contains detailed 3D models.
              </p>
            </div>

            {projectsLoading && (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <Loader2 className="w-12 h-12 animate-spin mb-4" />
                <p>Scanning repository for CAD projects…</p>
              </div>
            )}

            {projectsError && !projectsLoading && (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <Box className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-destructive mb-4">{projectsError}</p>
                <Button variant="outline" onClick={() => window.location.reload()} className="gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Retry
                </Button>
              </div>
            )}

            {!projectsLoading && !projectsError && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {projects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onClick={() => setSelectedProject(project)}
                  />
                ))}
              </div>
            )}

            {!projectsLoading && !projectsError && projects.length === 0 && (
              <div className="text-center py-16 text-muted-foreground">
                <Box className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No projects available yet.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CADVisualization;
