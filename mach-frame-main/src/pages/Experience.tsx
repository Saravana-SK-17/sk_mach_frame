import { Briefcase, MapPin, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Experience = () => {
  const experiences = [
    {
      title: "Volunteer Graduate Researcher",
      company: "Electronics, MEMS & Nanoelectronics Systems Packaging Center (EMNSPC) – UTA",
      location: "Arlington, TX",
      period: "Jan 2026 – Present",
      description: "Supporting experimental research in electronic packaging reliability through specimen preparation and thermomechanical characterization.",
      highlights: [
        "Prepared high-precision material specimens for structural and thermal testing procedures",
        "Conducted material characterization using Thermomechanical Analysis (TMA) to evaluate dimensional stability and thermal expansion metrics",
        "Documented experimental test data to support ongoing lab research projects in electronic packaging reliability"
      ],
      type: "research"
    },
    {
      title: "Aerospace Intern",
      company: "SDSC SHAR, ISRO",
      location: "Sriharikota, India",
      period: "2022",
      description: "Contributed to structural testing efforts evaluating dynamic conditions experienced by launch vehicles during lift-off.",
      highlights: [
        "Assisted in a small-scale static test setup to evaluate dynamic environmental factors during launch vehicle lift-off",
        "Processed and analyzed test data to evaluate structural response and component performance under loading conditions",
        "Gained hands-on exposure to aerospace structural testing procedures and safety protocols"
      ],
      type: "aerospace"
    },
    {
      title: "Simulation Intern",
      company: "SS Technologies",
      location: "India",
      period: "2021",
      description: "Explored satellite mission planning and orbital analysis using Systems Tool Kit (STK).",
      highlights: [
        "Gained hands-on experience using Systems Tool Kit (STK) for basic satellite mission planning studies",
        "Built basic mission scenarios and conducted introductory orbital and trajectory simulations",
        "Studied aerospace applications, trajectory analysis methods, and fundamental orbital mechanics tools"
      ],
      type: "simulation"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'research':
        return 'bg-accent/20 text-accent border-accent/30';
      case 'aerospace':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'simulation':
        return 'bg-accent/20 text-accent border-accent/30';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Experience
            </h1>
            <div className="w-20 h-1 bg-gradient-primary mx-auto mb-4"></div>
            <p className="text-lg text-muted-foreground">
              Professional journey in aerospace and engineering
            </p>
          </div>

          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card 
                key={index}
                className="bg-card/50 border-border hover:shadow-card transition-all duration-300 hover:border-primary/50 group"
              >
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Briefcase className="h-5 w-5 text-primary" />
                        <h3 className="text-2xl font-semibold text-primary group-hover:text-accent transition-colors">
                          {exp.title}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getTypeColor(exp.type)}`}>
                          {exp.type === 'aerospace' ? 'Aerospace' : exp.type === 'simulation' ? 'Simulation' : 'Research'}
                        </span>
                      </div>
                      
                      <h4 className="text-xl font-medium text-foreground mb-3">
                        {exp.company}
                      </h4>
                      
                      <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {exp.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {exp.period}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-lg text-foreground/90 mb-6 leading-relaxed">
                    {exp.description}
                  </p>

                  <div>
                    <h5 className="text-lg font-medium text-primary mb-3">Key Contributions</h5>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {exp.highlights.map((highlight, idx) => (
                        <li 
                          key={idx}
                          className="flex items-start gap-3 text-foreground/80"
                        >
                          <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Skills Gained */}
          <Card className="mt-12 bg-card/50 border-border hover:shadow-card transition-all duration-300">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-primary mb-6">Professional Skills Developed</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <h3 className="text-lg font-medium text-primary mb-2">Hardware Testing & Characterization</h3>
                  <p className="text-sm text-muted-foreground">Material sample preparation, Thermomechanical Analysis (TMA), and structural test data logging.</p>
                </div>
                
                <div className="text-center p-4 rounded-lg bg-accent/5 border border-accent/20">
                  <h3 className="text-lg font-medium text-accent mb-2">Engineering Analysis & Simulation</h3>
                  <p className="text-sm text-muted-foreground">Parametric 3D CAD design, Finite Element Analysis (FEA), and fluid-thermal boundary layer modeling.</p>
                </div>
                
                <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <h3 className="text-lg font-medium text-primary mb-2">Mission Simulation</h3>
                  <p className="text-sm text-muted-foreground">Trajectory analysis, orbital scenario building, and system-level applications using STK.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Experience;