import React, { useRef, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Maximize2, Download, Loader2, AlertCircle } from 'lucide-react';
import { CADModel } from '@/data/cadModels';

interface CADModelCardProps {
  model: CADModel;
}

export const CADModelCard: React.FC<CADModelCardProps> = ({ model }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modelViewerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Lazy load using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Handle model-viewer events
  useEffect(() => {
    if (!isVisible) return;
    
    const modelViewer = modelViewerRef.current;
    if (!modelViewer) return;

    const handleLoad = () => {
      setIsLoading(false);
      setHasError(false);
    };

    const handleError = () => {
      setIsLoading(false);
      setHasError(true);
    };

    modelViewer.addEventListener('load', handleLoad);
    modelViewer.addEventListener('error', handleError);

    return () => {
      modelViewer.removeEventListener('load', handleLoad);
      modelViewer.removeEventListener('error', handleError);
    };
  }, [isVisible]);

  const handleFullscreen = () => {
    window.open(model.glbUrl, '_blank');
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = model.glbUrl;
    link.download = `${model.title.replace(/\s+/g, '_')}.glb`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="overflow-hidden bg-card border-border hover:border-primary/50 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-semibold text-foreground">
            {model.title}
          </CardTitle>
          <Badge 
            variant="outline" 
            className="text-xs shrink-0 border-muted-foreground/30 text-muted-foreground"
          >
            {model.designType}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
          {model.subtitle}
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {model.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Model Viewer Container */}
        <div 
          ref={containerRef}
          className="relative w-full h-64 bg-muted rounded-lg overflow-hidden"
        >
          {!isVisible && (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
              <span className="text-sm">Scroll to load model</span>
            </div>
          )}

          {isVisible && isLoading && !hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted z-10">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="text-sm">Loading 3D model…</span>
              </div>
            </div>
          )}

          {isVisible && hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted z-10">
              <div className="flex flex-col items-center gap-2 text-destructive">
                <AlertCircle className="w-6 h-6" />
                <span className="text-sm">Failed to load model</span>
              </div>
            </div>
          )}

          {isVisible && (
            <model-viewer
              ref={modelViewerRef as any}
              src={model.glbUrl}
              poster={model.posterUrl}
              alt={model.title}
              camera-controls
              auto-rotate
              shadow-intensity="1"
              style={{ width: '100%', height: '100%' }}
            />
          )}
        </div>

        {/* Highlights */}
        <ul className="space-y-1 text-sm text-muted-foreground">
          {model.highlights.map((highlight, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleFullscreen}
          >
            <Maximize2 className="w-4 h-4 mr-2" />
            Open Fullscreen
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleDownload}
          >
            <Download className="w-4 h-4 mr-2" />
            Download GLB
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
