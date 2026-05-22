import { useState } from "react";
import { ExternalLink, FileText, Rocket, Zap, Cpu, Search, Thermometer } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const Portfolio = () => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Hybrid Rocket Propulsion System",
      category: "propulsion",
      description: "Evaluated axial and swirl injector designs for hybrid rocket engines to assess fluid flow behavior and efficiency.",
      longDescription: "Evaluated axial and swirl injector designs for hybrid rocket engines to assess fluid flow behavior and efficiency. Compared the regression burn rates of paraffin wax fuel grains utilizing custom nylon molds of various shapes to analyze core combustion efficiency.",
      icon: Rocket,
      technologies: ["SolidWorks", "Experimental Design"],
      status: "Completed",
      image: "/api/placeholder/400/300"
    },
    {
      id: 2,
      title: "Pulse Detonation Engine (PDE) Testing",
      category: "propulsion",
      description: "Assisted in testing and troubleshooting ignition limits in a lab-scale PDE setup by adjusting fuel-air mixture ratios and spark duration variables.",
      longDescription: "Assisted in testing and troubleshooting ignition limits in a lab-scale PDE setup by adjusting fuel-air mixture ratios and spark duration variables. Identified low ignition energy constraints and retrofitted the setup with a high-energy igniter to successfully generate detonation pulses.",
      icon: Zap,
      technologies: ["Hardware Testing", "Mechanical Assembly"],
      status: "Completed",
      image: "/api/placeholder/400/300"
    },
    {
      id: 3,
      title: "Hydrodynamic & Thermal Boundary Layer Analysis",
      category: "thermal-fluid",
      description: "Conducted numerical hydrodynamic and thermal boundary layer analysis by solving the non-linear Blasius equation.",
      longDescription: "Conducted numerical hydrodynamic and thermal boundary layer analysis by solving the non-linear Blasius equation. Modeled heat transfer characteristics across varying Prandtl numbers to study fluid flow behavior and optimize local cooling efficiency.",
      icon: Thermometer,
      technologies: ["MS Excel", "Numerical Methods"],
      status: "Completed",
      image: "/api/placeholder/400/300"
    },
    {
      id: 4,
      title: "Real-Time Motion Tracking System",
      category: "electronics-programming",
      description: "Developed a real-time orientation detection system utilizing an MPU6050 six-axis MEMS sensor integrated with an Arduino microcontroller.",
      longDescription: "Developed a real-time orientation detection system utilizing an MPU6050 six-axis MEMS sensor integrated with an Arduino microcontroller. Processed raw accelerometer and gyroscope data through basic sensor fusion parameters for precise angular tracking.",
      icon: Cpu,
      technologies: ["Arduino", "Python", "C"],
      status: "Completed",
      image: "/api/placeholder/400/300"
    }
  ];

  const publication = {
    title: "Laser Propulsion: A Sustainable Clean Source of Propulsion and Studies of Its Thermal Limits",
    journal: "SSRN Journal (Published)",
    description: "Academic research review analyzing laser-based propulsion concepts, focusing on system thermal boundaries, energy absorption, and clean propulsion alternatives.",
    link: "https://dx.doi.org/10.2139/ssrn.4410561"
  };

  const categories = [
    { id: "all", name: "All Projects", count: projects.length },
    { id: "propulsion", name: "Propulsion Systems", count: projects.filter(p => p.category === "propulsion").length },
    { id: "thermal-fluid", name: "Thermal & Fluid Analysis", count: projects.filter(p => p.category === "thermal-fluid").length },
    { id: "electronics-programming", name: "Electronics & Programming", count: projects.filter(p => p.category === "electronics-programming").length }
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'propulsion':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'thermal-fluid':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'electronics-programming':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  const getCategoryDisplayName = (category: string) => {
    switch (category) {
      case 'propulsion':
        return 'Propulsion Systems';
      case 'thermal-fluid':
        return 'Thermal & Fluid Analysis';
      case 'electronics-programming':
        return 'Electronics & Programming';
      default:
        return category;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Portfolio
            </h1>
            <div className="w-20 h-1 bg-gradient-primary mx-auto mb-4"></div>
            <p className="text-lg text-muted-foreground">
              Mechanical design, CAD modeling, and engineering analysis projects
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={filter === category.id ? "default" : "outline"}
                onClick={() => setFilter(category.id)}
                className={`${
                  filter === category.id 
                    ? "bg-primary hover:bg-primary/90" 
                    : "border-border hover:border-primary/50"
                } transition-all duration-300`}
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const IconComponent = project.icon;
              return (
                <Card 
                  key={project.id}
                  className="bg-card/50 border-border hover:shadow-card transition-all duration-300 hover:border-primary/50 group overflow-hidden"
                >
                  <CardContent className="p-0">
                    {/* Project Image */}
                    <div className="relative h-48 bg-gradient-primary/10 flex items-center justify-center">
                      <IconComponent className="h-16 w-16 text-primary opacity-50" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent"></div>
                    </div>

                    <div className="p-6">
                      {/* Category Badge */}
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mb-3 ${getCategoryColor(project.category)}`}>
                        {getCategoryDisplayName(project.category)}
                      </span>

                      {/* Title */}
                      <h3 className="text-xl font-semibold text-primary mb-3 group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 2).map((tech, idx) => (
                          <span 
                            key={idx}
                            className="text-xs px-2 py-1 bg-muted/30 text-muted-foreground rounded"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 2 && (
                          <span className="text-xs px-2 py-1 bg-muted/30 text-muted-foreground rounded">
                            +{project.technologies.length - 2} more
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="flex-1">
                              <FileText className="h-4 w-4 mr-2" />
                              Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-3">
                                <IconComponent className="h-6 w-6 text-primary" />
                                {project.title}
                              </DialogTitle>
                            </DialogHeader>
                            
                            <div className="space-y-6">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getCategoryColor(project.category)}`}>
                                  {getCategoryDisplayName(project.category)}
                                </span>
                                <span className="text-sm text-muted-foreground">Status: {project.status}</span>
                              </div>

                              <p className="text-foreground/90 leading-relaxed">
                                {project.longDescription}
                              </p>

                              <div>
                                <h4 className="font-semibold text-primary mb-3">Technologies & Skills</h4>
                                <div className="flex flex-wrap gap-2">
                                  {project.technologies.map((tech, idx) => (
                                    <span 
                                      key={idx}
                                      className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Research Publication */}
          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-center mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Research Publication
            </h2>
            <Card className="bg-card/50 border-border ring-1 ring-accent/30 hover:shadow-card transition-all duration-300 max-w-3xl mx-auto">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent/30">
                    <Search className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <span className="inline-block px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded mb-2">
                      Published
                    </span>
                    <h3 className="text-xl font-semibold text-primary mb-1">
                      {publication.title}
                    </h3>
                    <p className="text-sm text-muted-foreground italic">{publication.journal}</p>
                  </div>
                </div>
                <p className="text-foreground/90 leading-relaxed mb-6">
                  {publication.description}
                </p>
                <Button asChild>
                  <a href={publication.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Publication
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
