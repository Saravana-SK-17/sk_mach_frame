import React from 'react';
import { CADProject } from '@/types/cadProject';
import { Folder, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface ProjectCardProps {
  project: CADProject;
  onClick: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
      onClick={onClick}
    >
      {project.coverGlbUrl && (
        <div className="w-full h-48 bg-muted/30 border-b border-border/50 overflow-hidden">
          {/* @ts-ignore - model-viewer custom element */}
          <model-viewer
            src={project.coverGlbUrl}
            camera-controls
            auto-rotate
            auto-rotate-delay="0"
            rotation-per-second="20deg"
            interaction-prompt="none"
            disable-zoom
            shadow-intensity="1"
            exposure="1"
            style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
          />
        </div>
      )}
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Folder className="w-8 h-8" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              {project.name}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              {project.description}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
      </CardContent>
    </Card>
  );
};
