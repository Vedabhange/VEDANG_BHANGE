import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "C#", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "JavaScript", level: 88 },
        { name: "Java", level: 80 },
        { name: "Python", level: 75 }
      ]
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: ".NET Core", level: 95 },
        { name: "ReactJS", level: 90 },
        { name: "Entity Framework", level: 88 },
        { name: "Redux", level: 85 },
        { name: "Backbone.js", level: 80 }
      ]
    },
    {
      title: "Databases & Search",
      skills: [
        { name: "MSSQL", level: 90 },
        { name: "PostgreSQL", level: 85 },
        { name: "MySQL", level: 85 },
        { name: "ElasticSearch", level: 80 },
        { name: "MongoDB", level: 75 }
      ]
    },
    {
      title: "Tools & Methodologies",
      skills: [
        { name: "Git", level: 95 },
        { name: "Jenkins", level: 88 },
        { name: "JIRA", level: 90 },
        { name: "Scrum/Agile", level: 92 },
        { name: "jQuery", level: 85 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-navy to-blue-primary bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels across different technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="bg-card border-border hover:shadow-md transition-shadow duration-300 animate-slide-up" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-primary">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress 
                      value={skill.level} 
                      className="h-2"
                      style={{
                        '--progress-background': 'hsl(var(--secondary))',
                        '--progress-foreground': `linear-gradient(90deg, hsl(var(--navy)), hsl(var(--blue-primary)))`
                      } as React.CSSProperties}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold mb-8 text-foreground">Additional Competencies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Complex SQL Queries", "LINQ", "API Architecture", "System Migration", "Code Mentoring", 
              "Integration Testing", "Database Optimization", "Authentication Systems", "Handlebars", 
              "Gulp", "Cross-functional Collaboration", "Stakeholder Communication"
            ].map((skill, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors duration-200 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;