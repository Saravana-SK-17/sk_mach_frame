import { GraduationCap, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState, useRef } from "react";
const TopViewF1Car = ({
  className
}: {
  className?: string;
}) => <div className={`relative ${className}`}>
    <svg width="16" height="36" viewBox="0 0 16 36" className="text-white">
      {/* Front wing */}
      <rect x="2" y="2" width="12" height="2" rx="1" fill="currentColor" />
      {/* Nose cone */}
      <rect x="6" y="4" width="4" height="6" rx="1" fill="currentColor" />
      {/* Main body/cockpit */}
      <rect x="4" y="10" width="8" height="12" rx="1" fill="currentColor" />
      {/* Engine cover */}
      <rect x="5" y="22" width="6" height="8" rx="1" fill="currentColor" />
      {/* Rear wing */}
      <rect x="3" y="30" width="10" height="2" rx="1" fill="currentColor" />
      {/* Front wheels */}
      <rect x="1" y="8" width="2" height="5" rx="1" fill="currentColor" />
      <rect x="13" y="8" width="2" height="5" rx="1" fill="currentColor" />
      {/* Rear wheels */}
      <rect x="0" y="20" width="3" height="6" rx="1" fill="currentColor" />
      <rect x="13" y="20" width="3" height="6" rx="1" fill="currentColor" />
      {/* Cockpit opening */}
      <rect x="6" y="12" width="4" height="6" rx="1" fill="rgba(255,255,255,0.2)" />
    </svg>
  </div>;
const About = () => {
  const [carPosition, setCarPosition] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current || !containerRef.current) return;
      const timelineRect = timelineRef.current.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate scroll progress through the timeline section
      const timelineTop = timelineRect.top;
      const timelineHeight = timelineRect.height;
      const scrollProgress = Math.max(0, Math.min(1, (windowHeight / 2 - timelineTop) / timelineHeight));
      setCarPosition(scrollProgress * 100);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const education = [{
    degree: "MS in Mechanical Engineering",
    institution: "University of Texas at Arlington",
    period: "Expected Dec 2026",
    status: "current",
    details: [
      "Graduate Volunteer at the Electronics, MEMS & Nanoelectronics Systems Packaging Center (EMNSPC).",
      "Focus on precision specimen sample preparation and material testing using Thermomechanical Analysis (TMA)."
    ]
  }, {
    degree: "B.Tech in Aerospace Engineering",
    institution: "Karunya Institute of Technology and Sciences",
    period: "2023",
    status: "completed"
  }];
  return <div className="min-h-screen bg-gradient-background pt-24 pb-16" ref={containerRef}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About Me
            </h1>
            <div className="w-20 h-1 bg-gradient-primary mx-auto"></div>
          </div>

          {/* Bio Section */}
          <Card className="mb-16 bg-card/50 border-border hover:shadow-card transition-all duration-300">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-primary mb-6">Professional Bio</h2>
              <p className="text-lg leading-relaxed text-foreground/90">I am a mechanical engineering graduate student at the University of Texas at Arlington with a background in aerospace engineering. Currently, I am volunteering at UTA's Electronics, MEMS & Nanoelectronics Systems Packaging Center (EMNSPC), where my work focuses on sample preparation and Thermomechanical Analysis (TMA).</p>
              <p className="text-lg leading-relaxed text-foreground/90 mt-4">My academic and project experience covers 3D CAD modeling and assembly design in SolidWorks, geometric tolerancing (GD&T), and structural and thermal analysis using ANSYS and Abaqus. I am interested in applying these engineering fundamentals to design practical, manufacturable mechanical components and thermal systems.</p>
            </CardContent>
          </Card>

          {/* Education Timeline */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-primary mb-8 text-center">Education</h2>
            <div className="relative" ref={timelineRef}>
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-primary"></div>
              
              {/* Animated Car */}
              <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-300 ease-out" style={{
              top: `${carPosition}%`,
              transform: `translateX(-50%) translateY(-50%)`
            }}>
                <div className="bg-primary text-white p-2 rounded-full shadow-glow animate-pulse-glow">
                  <TopViewF1Car />
                </div>
              </div>
              
              {education.map((edu, index) => <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>
                  
                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                    <Card className="bg-card/50 border-border hover:shadow-card transition-all duration-300 hover:border-primary/50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <GraduationCap className="h-5 w-5 text-primary" />
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${edu.status === 'current' ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-primary'}`}>
                            {edu.status === 'current' ? 'In Progress' : 'Completed'}
                          </span>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-primary mb-2">
                          {edu.degree}
                        </h3>
                        
                        <p className="text-muted-foreground mb-3">
                          {edu.institution}
                        </p>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                          <Calendar className="h-4 w-4" />
                          {edu.period}
                        </div>
                        
                        {edu.details && <div className="space-y-2 mt-4 pt-4 border-t border-border/50">
                            <p className="text-sm font-medium text-accent">Lab Activity</p>
                            <ul className="space-y-1.5">
                              {edu.details.map((detail, i) => <li key={i} className="text-sm text-foreground/80 leading-relaxed">
                                  • {detail}
                                </li>)}
                            </ul>
                          </div>}
                      </CardContent>
                    </Card>
                  </div>
                </div>)}
            </div>
          </div>

          {/* Relevant Graduate Coursework */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-primary mb-8 text-center">Relevant Graduate Coursework</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-card/50 border-border hover:shadow-card transition-all duration-300 hover:border-primary/50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium text-accent mb-4">Thermal & Materials Sciences</h3>
                  <ul className="space-y-3 text-foreground/80">
                    <li className="text-sm leading-relaxed">
                      <span className="font-medium text-foreground">Computational Techniques in Electronic Packaging (ME 5353):</span> Thermal packaging design, component cooling methods, and thermomechanical evaluation.
                    </li>
                    <li className="text-sm leading-relaxed">
                      <span className="font-medium text-foreground">Failure Analysis & Reliability (MSE 5339):</span> Mechanics of material degradation, physics of failure, and structural reliability criteria.
                    </li>
                    <li className="text-sm leading-relaxed">
                      <span className="font-medium text-foreground">Thermal Conduction (ME 5316):</span> Multi-dimensional steady and transient heat conduction modeling.
                    </li>
                    <li className="text-sm leading-relaxed">
                      <span className="font-medium text-foreground">Nanoscale Materials (MSE 5320):</span> Structural and thermal characterization of micro- and nano-scale material systems.
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border hover:shadow-card transition-all duration-300 hover:border-primary/50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium text-accent mb-4">Design, Analysis & Manufacturing</h3>
                  <ul className="space-y-3 text-foreground/80">
                    <li className="text-sm leading-relaxed">
                      <span className="font-medium text-foreground">Finite Element Methods (AE 5310):</span> Structural mechanics modeling, stiffness matrix formulations, and boundary condition application.
                    </li>
                    <li className="text-sm leading-relaxed">
                      <span className="font-medium text-foreground">Metal Additive Manufacturing (ME 5328):</span> Additive manufacturing systems, localized thermal behavior, and component design rules.
                    </li>
                    <li className="text-sm leading-relaxed">
                      <span className="font-medium text-foreground">Intermediate Mechanics of Materials (ME 5339):</span> Stress-strain relationships, structural transformations, and component failure criteria.
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Values/Interests */}
          <Card className="bg-card/50 border-border hover:shadow-card transition-all duration-300">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-primary mb-6">Research Interests</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-accent">Mechanical Design & Testing</h3>
                  <ul className="space-y-2 text-foreground/80">
                    <li>• Mechanical components, mechanism moving assemblies, and design for manufacturability (DFM)</li>
                    <li>• Application of ASME Y14.5 Geometric Dimensioning & Tolerancing (GD&T) loops</li>
                    <li>• Experimental material evaluation, thermal testing, and lab sample preparation</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-accent">Engineering Analysis & Simulation</h3>
                  <ul className="space-y-2 text-foreground/80">
                    <li>• Structural and thermal Finite Element Analysis (FEA) using ANSYS and Abaqus</li>
                    <li>• Fluid flow systems, boundary layer behavior, and convective heat transfer characteristics</li>
                    <li>• System-level performance tracking and numerical optimization methods</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>;
};
export default About;