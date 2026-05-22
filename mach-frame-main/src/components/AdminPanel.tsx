import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Plus, Edit, Trash2, Save, Eye, EyeOff, Upload } from "lucide-react";
import { PortfolioProject } from "@/data/cadPortfolio";
import { toast } from "sonner";

interface AdminPanelProps {
  projects: PortfolioProject[];
  onProjectsUpdate: (projects: PortfolioProject[]) => void;
  onLogout: () => void;
}

export const AdminPanel = ({ projects, onProjectsUpdate, onLogout }: AdminPanelProps) => {
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const [formData, setFormData] = useState<Partial<PortfolioProject>>({});
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleEditProject = (project: PortfolioProject) => {
    setEditingProject(project);
    setFormData(project);
    setIsCreatingNew(false);
  };

  const handleCreateNew = () => {
    setIsCreatingNew(true);
    setEditingProject(null);
    setFormData({
      title: "",
      description: "",
      category: "",
      software: "",
      complexity: "Intermediate",
      year: new Date().getFullYear(),
      duration: "",
      challenges: [],
      outcomes: [],
      technologies: [],
      featured: false,
      status: 'draft'
    });
    setUploadedFile(null);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.name.toLowerCase().endsWith('.stl') || 
          file.name.toLowerCase().endsWith('.obj') ||
          file.name.toLowerCase().endsWith('.glb') ||
          file.name.toLowerCase().endsWith('.gltf')) {
        setUploadedFile(file);
        const fileUrl = URL.createObjectURL(file);
        setFormData(prev => ({ ...prev, modelUrl: fileUrl }));
        toast.success("CAD file uploaded successfully");
      } else {
        toast.error("Please upload a valid CAD file (.stl, .obj, .glb, .gltf)");
      }
    }
  };

  const handleSaveProject = () => {
    if ((!editingProject && !isCreatingNew) || !formData.title?.trim()) {
      toast.error("Please fill in required fields");
      return;
    }

    const projectData: PortfolioProject = {
      ...formData as PortfolioProject,
      id: editingProject?.id || `project-${Date.now()}`,
      year: formData.year || new Date().getFullYear(),
      challenges: formData.challenges || [],
      outcomes: formData.outcomes || [],
      technologies: formData.technologies || [],
    };

    if (isCreatingNew) {
      onProjectsUpdate([...projects, projectData]);
      toast.success("New project created successfully");
    } else if (editingProject) {
      const updatedProjects = projects.map(p => 
        p.id === editingProject.id ? projectData : p
      );
      onProjectsUpdate(updatedProjects);
      toast.success("Project updated successfully");
    }
    
    setEditingProject(null);
    setFormData({});
    setIsCreatingNew(false);
    setUploadedFile(null);
  };

  const handleDeleteProject = (projectId: string) => {
    const updatedProjects = projects.filter(p => p.id !== projectId);
    onProjectsUpdate(updatedProjects);
    toast.success("Project deleted successfully");
  };

  const toggleProjectStatus = (projectId: string) => {
    const updatedProjects = projects.map(p => 
      p.id === projectId 
        ? { ...p, status: p.status === 'published' ? 'draft' as const : 'published' as const }
        : p
    );
    onProjectsUpdate(updatedProjects);
    toast.success("Project status updated");
  };

  const toggleFeatured = (projectId: string) => {
    const updatedProjects = projects.map(p => 
      p.id === projectId ? { ...p, featured: !p.featured } : p
    );
    onProjectsUpdate(updatedProjects);
    toast.success("Featured status updated");
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2">Portfolio Admin</h1>
            <p className="text-muted-foreground">Manage your CAD portfolio projects</p>
          </div>
          <Button onClick={onLogout} variant="outline">Logout</Button>
        </div>

        <Tabs defaultValue="projects" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="projects">Manage Projects</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Projects List */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-primary">Projects ({projects.length})</h2>
                  <Button onClick={handleCreateNew} className="bg-primary hover:bg-primary/90">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Project
                  </Button>
                </div>
                {projects.map((project) => (
                  <Card key={project.id} className="bg-card border-border">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg text-foreground">{project.title}</CardTitle>
                          <CardDescription className="text-sm">{project.category}</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant={project.status === 'published' ? "default" : "secondary"}>
                            {project.status}
                          </Badge>
                          {project.featured && <Badge variant="outline">Featured</Badge>}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditProject(project)}
                          className="text-xs"
                        >
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleProjectStatus(project.id)}
                          className="text-xs"
                        >
                          {project.status === 'published' ? (
                            <><EyeOff className="h-3 w-3 mr-1" />Draft</>
                          ) : (
                            <><Eye className="h-3 w-3 mr-1" />Publish</>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleFeatured(project.id)}
                          className="text-xs"
                        >
                          {project.featured ? "Unfeature" : "Feature"}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteProject(project.id)}
                          className="text-xs"
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Edit/Create Form */}
              <div>
                <h2 className="text-xl font-semibold text-primary mb-4">
                  {isCreatingNew ? "Create New Project" : editingProject ? "Edit Project" : "Select a project to edit or create a new one"}
                </h2>
                {(editingProject || isCreatingNew) && (
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle>
                        {isCreatingNew ? "New Project" : `Editing: ${editingProject?.title}`}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Title *</Label>
                          <Input
                            value={formData.title || ""}
                            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label>Category</Label>
                          <Input
                            value={formData.category || ""}
                            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={formData.description || ""}
                          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                          rows={3}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Software</Label>
                          <Input
                            value={formData.software || ""}
                            onChange={(e) => setFormData(prev => ({ ...prev, software: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label>Client</Label>
                          <Input
                            value={formData.client || ""}
                            onChange={(e) => setFormData(prev => ({ ...prev, client: e.target.value }))}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label>Complexity</Label>
                          <Input
                            value={formData.complexity || ""}
                            onChange={(e) => setFormData(prev => ({ ...prev, complexity: e.target.value }))}
                            placeholder="e.g., Advanced"
                          />
                        </div>
                        <div>
                          <Label>Year</Label>
                          <Input
                            type="number"
                            value={formData.year || ""}
                            onChange={(e) => setFormData(prev => ({ ...prev, year: parseInt(e.target.value) || new Date().getFullYear() }))}
                          />
                        </div>
                        <div>
                          <Label>Duration</Label>
                          <Input
                            value={formData.duration || ""}
                            onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                            placeholder="e.g., 3 months"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>CAD File (Local Upload)</Label>
                        <div className="flex items-center gap-4">
                          <Input
                            type="file"
                            accept=".stl,.obj,.glb,.gltf"
                            onChange={handleFileUpload}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()}
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            Upload
                          </Button>
                        </div>
                        {uploadedFile && (
                          <p className="text-sm text-primary mt-2">
                            Uploaded: {uploadedFile.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label>Technologies (comma-separated)</Label>
                        <Input
                          value={formData.technologies?.join(", ") || ""}
                          onChange={(e) => setFormData(prev => ({ 
                            ...prev, 
                            technologies: e.target.value.split(",").map(t => t.trim()).filter(Boolean)
                          }))}
                          placeholder="e.g., SolidWorks, FEA, 3D Printing"
                        />
                      </div>

                      <div>
                        <Label>Challenges (one per line)</Label>
                        <Textarea
                          value={formData.challenges?.join("\n") || ""}
                          onChange={(e) => setFormData(prev => ({ 
                            ...prev, 
                            challenges: e.target.value.split("\n").filter(Boolean)
                          }))}
                          rows={3}
                          placeholder="Enter each challenge on a new line"
                        />
                      </div>

                      <div>
                        <Label>Outcomes (one per line)</Label>
                        <Textarea
                          value={formData.outcomes?.join("\n") || ""}
                          onChange={(e) => setFormData(prev => ({ 
                            ...prev, 
                            outcomes: e.target.value.split("\n").filter(Boolean)
                          }))}
                          rows={3}
                          placeholder="Enter each outcome on a new line"
                        />
                      </div>

                      <div className="flex gap-2 pt-4">
                        <Button onClick={handleSaveProject} className="bg-primary hover:bg-primary/90">
                          <Save className="h-4 w-4 mr-2" />
                          Save Project
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => {
                            setEditingProject(null);
                            setIsCreatingNew(false);
                            setFormData({});
                            setUploadedFile(null);
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Portfolio Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Settings panel for portfolio configuration.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
