import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Calendar, MapPin } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: "Best Developer Award 2023",
      organization: "TechCorp Inc.",
      date: "December 2023",
      location: "San Francisco, CA",
      description: "Recognized for outstanding performance and innovative solutions that improved system efficiency by 40%.",
      type: "Award"
    },
    {
      title: "Certified AWS Solutions Architect",
      organization: "Amazon Web Services",
      date: "August 2023",
      location: "Online",
      description: "Professional certification demonstrating expertise in designing distributed systems on AWS.",
      type: "Certification"
    },
    {
      title: "Open Source Contributor",
      organization: "React.js Community",
      date: "Ongoing",
      location: "Global",
      description: "Active contributor to React ecosystem with multiple accepted pull requests and community involvement.",
      type: "Recognition"
    },
    {
      title: "Hackathon Winner",
      organization: "DevFest 2022",
      date: "October 2022",
      location: "New York, NY",
      description: "First place winner for developing an innovative AI-powered productivity application in 48 hours.",
      type: "Competition"
    },
    {
      title: "Google Developer Expert",
      organization: "Google",
      date: "June 2022",
      location: "Mountain View, CA",
      description: "Selected as a Google Developer Expert for web technologies, joining an elite community of developers.",
      type: "Recognition"
    },
    {
      title: "Full Stack Web Development",
      organization: "FreeCodeCamp",
      date: "March 2020",
      location: "Online",
      description: "Completed comprehensive 300-hour curriculum covering modern web development technologies.",
      type: "Certification"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Award': return 'bg-yellow-100 text-yellow-800';
      case 'Certification': return 'bg-blue-100 text-blue-800';
      case 'Recognition': return 'bg-green-100 text-green-800';
      case 'Competition': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="achievements" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-navy to-blue-primary bg-clip-text text-transparent">
            Achievements
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Recognition and milestones that reflect my commitment to excellence and continuous growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-300 bg-card border-border animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <Award className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <Badge variant="secondary" className={`ml-2 ${getTypeColor(achievement.type)}`}>
                    {achievement.type}
                  </Badge>
                </div>
                <CardTitle className="text-lg leading-tight">{achievement.title}</CardTitle>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="text-sm font-medium text-primary">
                    {achievement.organization}
                  </div>
                  
                  <div className="flex items-center text-sm text-muted-foreground space-x-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {achievement.date}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {achievement.location}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;