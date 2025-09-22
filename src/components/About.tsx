import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Code, Palette, Rocket, Users } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Full Stack Development",
      description: "Proficient in both frontend and backend technologies, creating seamless end-to-end solutions."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Crafting intuitive and visually appealing user interfaces with a focus on user experience."
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Performance Optimization",
      description: "Building fast, efficient applications with optimal performance and scalability in mind."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration",
      description: "Experienced in agile development methodologies and cross-functional team collaboration."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-navy to-blue-primary bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I'm a dedicated Software Engineer with 2.9 years of experience at HealthLevel India Pvt. Ltd., 
              specializing in .NET Core, ReactJS, and modern web technologies. My expertise includes 
              API architecture refinement, database optimization, and leading technical migrations 
              that significantly improve system performance and maintainability.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I hold an MCA from Vishwakarma Institute of Technology with a 9.4 CGPA and have published 
              research in IEEE Xplore. I'm passionate about mentoring junior developers, driving agile 
              delivery, and implementing solutions that reduce manual effort and improve system efficiency.
            </p>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25%</div>
                <div className="text-sm text-muted-foreground">API Failure Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">2.9+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">9.4</div>
                <div className="text-sm text-muted-foreground">MCA CGPA</div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 animate-slide-up">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-md transition-shadow duration-300 bg-card border-border">
                <CardContent className="p-0">
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;