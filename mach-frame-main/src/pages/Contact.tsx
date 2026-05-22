import { useState } from "react";
import { Mail, Phone, Linkedin, Send, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    toast
  } = useToast();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_name: "Saravanakumar Murugan"
      };
      await emailjs.send('service_0nrgs88', 'template_1u5z9oc', templateParams, 'Js7uj-roONx7OVnVM');
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon."
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Failed to Send",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const contactInfo = [{
    icon: Mail,
    label: "Email",
    value: "sxm2287@mavs.uta.edu",
    link: "mailto:sxm2287@mavs.uta.edu"
  }, {
    icon: Phone,
    label: "Phone",
    value: "(682) 667-6143",
    link: "tel:+16826676143"
  }, {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect with me",
    link: "https://www.linkedin.com/in/saravanakumar-murugan-023a03193/"
  }, {
    icon: MapPin,
    label: "Location",
    value: "Arlington, Texas",
    link: null
  }];
  return <div className="min-h-screen bg-gradient-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Get In Touch
            </h1>
            <div className="w-20 h-1 bg-gradient-primary mx-auto mb-4"></div>
            <p className="text-lg text-muted-foreground">Open to full-time roles, internships, and engineering collaborations</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-primary mb-6">Contact Information</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  I'm always interested in discussing new opportunities, collaborations, 
                  or sharing insights about aerospace engineering and propulsion systems. 
                  Feel free to reach out!
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon;
                return <Card key={index} className="bg-card/50 border-border hover:shadow-card transition-all duration-300 hover:border-primary/50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                            <IconComponent className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-medium text-muted-foreground">
                              {contact.label}
                            </h3>
                            {contact.link ? <a href={contact.link} className="text-foreground hover:text-primary transition-colors" target={contact.link.startsWith('http') ? '_blank' : undefined} rel={contact.link.startsWith('http') ? 'noopener noreferrer' : undefined}>
                                {contact.value}
                              </a> : <p className="text-foreground">{contact.value}</p>}
                          </div>
                        </div>
                      </CardContent>
                    </Card>;
              })}
              </div>

              {/* Quick Contact Links */}
              <div className="pt-8">
                <h3 className="text-lg font-medium text-primary mb-4">Quick Actions</h3>
                <div className="flex gap-4">
                  <Button asChild className="flex-1">
                    <a href="mailto:sxm2287@mavs.uta.edu">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Email
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="https://www.linkedin.com/in/saravanakumar-murugan-023a03193/" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-4 w-4 mr-2" />
                      LinkedIn
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-card/50 border-border hover:shadow-card transition-all duration-300">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold text-primary mb-6">Send a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required className="bg-background/50 border-border focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required className="bg-background/50 border-border focus:border-primary" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required className="bg-background/50 border-border focus:border-primary" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={6} className="bg-background/50 border-border focus:border-primary resize-none" />
                  </div>

                  <Button type="submit" className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300" disabled={isSubmitting}>
                    {isSubmitting ? <>Sending...</> : <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
};
export default Contact;