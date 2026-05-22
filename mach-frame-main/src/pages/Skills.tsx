import { Settings, Code, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const Skills = () => {
  const skillCategories = [
    {
      title: "Engineering & Design Tools",
      icon: Settings,
      color: "primary",
      skills: [
        { name: "SolidWorks", level: 80, label: "Advanced", description: "Component modeling, complex moving assemblies, and 2D drafting" },
        { name: "AutoCAD", level: 75, label: "Intermediate", description: "2D layout configuration and schematics" },
        { name: "Creo Parametric", level: 70, label: "Intermediate", description: "Parametric part design and feature modeling" }
      ]
    },
    {
      title: "Analysis & Simulation Software",
      icon: Activity,
      color: "blue-500",
      skills: [
        { name: "ANSYS", level: 75, label: "Intermediate", description: "Structural FEA and thermal conduction simulation validation" },
        { name: "Abaqus", level: 65, label: "Working Knowledge", description: "Finite element modeling and structural mechanics analysis" },
        { name: "Systems Tool Kit (STK)", level: 70, label: "Intermediate", description: "Satellite trajectory simulations and orbital mechanics planning" }
      ]
    },
    {
      title: "Programming & Computational Tools",
      icon: Code,
      color: "accent",
      skills: [
        { name: "Python", level: 75, label: "Proficient", description: "Data processing, numeric scripting, and parameter optimization plots" },
        { name: "MATLAB", level: 70, label: "Intermediate", description: "Numerical analysis, matrix calculations, and system modeling" },
        { name: "C Programming", level: 65, label: "Working Knowledge", description: "Microcontroller logic scripts and basic embedded programming" },
        { name: "LaTeX", level: 65, label: "Working Knowledge", description: "Technical reports and scientific documentation formatting" }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          bg: 'bg-primary/10',
          border: 'border-primary/30',
          text: 'text-primary',
          icon: 'text-primary'
        };
      case 'accent':
        return {
          bg: 'bg-accent/10',
          border: 'border-accent/30',
          text: 'text-accent',
          icon: 'text-accent'
        };
      case 'blue-500':
        return {
          bg: 'bg-blue-500/10',
          border: 'border-blue-500/30',
          text: 'text-blue-400',
          icon: 'text-blue-400'
        };
      case 'green-500':
        return {
          bg: 'bg-green-500/10',
          border: 'border-green-500/30',
          text: 'text-green-400',
          icon: 'text-green-400'
        };
      default:
        return {
          bg: 'bg-muted/10',
          border: 'border-muted/30',
          text: 'text-muted-foreground',
          icon: 'text-muted-foreground'
        };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Skills & Expertise
            </h1>
            <div className="w-20 h-1 bg-gradient-primary mx-auto mb-4"></div>
            <p className="text-lg text-muted-foreground">
              Technical competencies and professional capabilities
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              const colors = getColorClasses(category.color);
              
              return (
                <Card 
                  key={index}
                  className="bg-card/50 border-border hover:shadow-card transition-all duration-300 hover:border-primary/50"
                >
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`p-3 rounded-lg ${colors.bg} border ${colors.border}`}>
                        <IconComponent className={`h-6 w-6 ${colors.icon}`} />
                      </div>
                      <h3 className={`text-xl font-semibold ${colors.text}`}>
                        {category.title}
                      </h3>
                    </div>

                    <div className="space-y-5">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skillIndex} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-foreground">
                              {skill.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {skill.label}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {skill.description}
                          </p>
                          <Progress 
                            value={skill.level} 
                            className="h-2"
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Competencies */}
          <Card className="bg-card/50 border-border hover:shadow-card transition-all duration-300">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-primary mb-8 text-center">Additional Competencies</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-accent mb-4">Design & Manufacturing</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• ASME Y14.5 GD&T Fundamentals</li>
                    <li>• Design for Manufacturability (DFM)</li>
                    <li>• Assembly & Tolerance Stack Analysis</li>
                    <li>• Mechanical Drafting Standards</li>
                  </ul>
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-medium text-accent mb-4">Testing & Validation</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Thermomechanical Analysis (TMA)</li>
                    <li>• Microstructural Specimen Preparation</li>
                    <li>• Experimental Data Acquisition</li>
                    <li>• Hardware Troubleshooting</li>
                  </ul>
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-medium text-accent mb-4">Professional Capabilities</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Technical Report Writing</li>
                    <li>• Engineering Presentation Delivery</li>
                    <li>• Cross-functional Collaboration</li>
                    <li>• Structural Problem-Solving</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Skills;