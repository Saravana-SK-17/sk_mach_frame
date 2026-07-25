import { ArrowRight, Download, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
const Home = () => {
  return <div className="min-h-screen bg-gradient-background relative overflow-hidden">
      {/* Enhanced mesh gradient background */}
      <div className="absolute inset-0 bg-gradient-mesh animate-mesh-move opacity-50"></div>
      
      {/* Enhanced floating glass elements */}
      <div className="absolute top-20 left-10 w-40 h-40 rounded-full glass-card animate-float opacity-60" style={{
      animationDelay: '0s'
    }}></div>
      <div className="absolute top-60 right-16 w-28 h-28 rounded-full glass-card animate-float opacity-50" style={{
      animationDelay: '2s'
    }}></div>
      <div className="absolute bottom-40 left-1/4 w-48 h-48 rounded-full glass-card animate-float opacity-40" style={{
      animationDelay: '4s'
    }}></div>
      <div className="absolute bottom-20 right-1/4 w-32 h-32 rounded-full glass-card animate-float opacity-45" style={{
      animationDelay: '6s'
    }}></div>
      
      <div className="container mx-auto px-4 pt-28 pb-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-fade-in-up">
            {/* Enhanced Profile Image */}
            <div className="relative w-36 h-36 mx-auto mb-8 rounded-full bg-gradient-primary p-1 shadow-primary animate-float pulse-glow">
              <div className="w-full h-full rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-5xl font-bold text-primary shadow-soft">
                SM
              </div>
            </div>

            {/* Enhanced Hero Content */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 gradient-text leading-[1.1] py-4">
              Saravanakumar Murugan
            </h1>
            
            <h2 className="text-2xl md:text-3xl text-muted-foreground mb-8 font-medium">
              Mechanical & Aerospace Engineer
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-16">
              Design-focused mechanical engineer with hands-on experience in CAD modeling, assemblies, and engineering analysis. Interested in translating concepts into manufacturable, real-world designs.
            </p>

           {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              <Button size="lg" className="btn-primary group px-8 py-4 text-lg font-medium rounded-xl" asChild>
                <a href="https://raw.githubusercontent.com/Saravana-SK-17/Resume/main/Saravanakumar_Murugan_Resume%20(4).pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-3 h-5 w-5 group-hover:animate-bounce" />
                  Download Resume
                </a>
              </Button>
              
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg font-medium rounded-xl border-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:shadow-primary hover:-translate-y-1" asChild>
                <Link to="/contact">
                  <Mail className="mr-3 h-5 w-5" />
                  Get In Touch
                </Link>
              </Button>
            </div>
          </div>

          {/* Enhanced Quick Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto animate-fade-in-up" style={{
          animationDelay: '0.2s'
        }}>
            <Link to="/portfolio" className="group glass-card p-8 rounded-2xl hover:shadow-large transition-all duration-500 hover:-translate-y-2 transform">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-primary group-hover:text-accent transition-colors duration-300">
                  Portfolio
                </h3>
                <ArrowRight className="h-6 w-6 text-primary group-hover:translate-x-2 group-hover:text-accent transition-all duration-300" />
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Explore engineered propulsion systems, component-level CAD assemblies, and fluid-thermal boundary layer simulations.
              </p>
              <div className="w-full h-1 bg-gradient-primary rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </Link>

            <Link to="/experience" className="group glass-card p-8 rounded-2xl hover:shadow-large transition-all duration-500 hover:-translate-y-2 transform">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-primary group-hover:text-accent transition-colors duration-300">
                  Experience
                </h3>
                <ArrowRight className="h-6 w-6 text-primary group-hover:translate-x-2 group-hover:text-accent transition-all duration-300" />
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Details on structural validation work at ISRO (SDSC SHAR), mission simulations using STK, and hardware thermal reliability testing at UTA's EMNSPC center.
              </p>
              <div className="w-full h-1 bg-gradient-primary rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </Link>

            <Link to="/skills" className="group glass-card p-8 rounded-2xl hover:shadow-large transition-all duration-500 hover:-translate-y-2 transform">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-primary group-hover:text-accent transition-colors duration-300">
                  Skills
                </h3>
                <ArrowRight className="h-6 w-6 text-primary group-hover:translate-x-2 group-hover:text-accent transition-all duration-300" />
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Advanced mastery of SolidWorks assemblies, ANSYS structural and thermal simulation, and scripting workflows using Python and MATLAB.
              </p>
              <div className="w-full h-1 bg-gradient-primary rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </Link>
          </div>

          {/* Enhanced Contact Links */}
          <div className="flex justify-center gap-8 mt-20 animate-fade-in-up" style={{
          animationDelay: '0.4s'
        }}>
            <a href="https://www.linkedin.com/in/saravanakumar-murugan-023a03193/" target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl glass-card hover:shadow-large transition-all duration-500 hover:-translate-y-2 group">
              <Linkedin className="h-7 w-7 text-primary group-hover:text-accent transition-colors duration-300" />
            </a>
            <a href="mailto:sxm2287@mavs.uta.edu" className="p-5 rounded-2xl glass-card hover:shadow-large transition-all duration-500 hover:-translate-y-2 group">
              <Mail className="h-7 w-7 text-primary group-hover:text-accent transition-colors duration-300" />
            </a>
          </div>
        </div>
      </div>
    </div>;
};
export default Home;