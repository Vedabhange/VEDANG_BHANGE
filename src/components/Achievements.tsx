import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Calendar, MapPin } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: "Master of Computer Applications (MCA)",
      organization: "Vishwakarma Institute of Technology, Pune",
      date: "2021 - 2023",
      location: "Pune, India",
      description: "Graduated with exceptional academic performance, achieving 9.4 CGPA and strong foundation in software engineering principles.",
      type: "Education"
    },
    {
      title: "IEEE Research Publication",
      organization: "IEEE Xplore",
      url: "https://ieeexplore.ieee.org/document/10146655",
      date: "Published 2023",
      location: "Mumbai, India ",
      description: "Published research paper in IEEE Xplore digital library, contributing to academic knowledge in computer science and technology.",
      type: "Research"
    },
    {
      title: "Bachelor of Computer Applications (BCA)",
      organization: "Modern College of Arts, Science & Commerce",
      date: "2017 - 2020",
      location: "Pune, India",
      description: "Completed undergraduate degree with 9.1 CGPA, building strong programming and analytical foundations.",
      type: "Education"
    },
    {
      title: "API Performance Optimization",
      organization: "HealthLevel India Pvt. Ltd.",
      date: "2022 - Present",
      location: "Pune, India",
      description: "Achieved 25% reduction in API failures and 20% improvement in response times through .NET Core migration and optimization.",
      type: "Achievement"
    },
    {
      title: "Database Automation Success",
      organization: "HealthLevel India Pvt. Ltd.",
      date: "2023",
      location: "Pune, India",
      description: "Reduced manual DB schema creation effort by 90% through C# Bootstrapper automation and improved efficiency by 15%.",
      type: "Achievement"
    },
    {
      title: "Technical Leadership",
      organization: "HealthLevel India Pvt. Ltd.",
      date: "Ongoing",
      location: "Pune, India",
      description: "Successfully mentoring junior developers and driving agile delivery while leading complex technical migrations.",
      type: "Recognition"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Education': return 'bg-blue-100 text-blue-800';
      case 'Research': return 'bg-purple-100 text-purple-800';
      case 'Achievement': return 'bg-green-100 text-green-800';
      case 'Recognition': return 'bg-yellow-100 text-yellow-800';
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
                    {achievement.url ? (
                      <a href={achievement.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary/80">
                        {achievement.organization}
                      </a>
                    ) : (
                      achievement.organization
                    )}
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