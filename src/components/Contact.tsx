import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "bhangevedang@gmail.com",
      href: "mailto:bhangevedang@gmail.com"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+91 9527991261",
      href: "tel:+919527991261"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      value: "Pune, India",
      href: "#"
    }
  ];

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" }
  ];

  return (
    <section id="contact" className="py-20 bg-[var(--gradient-primary)]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Get In Touch
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you. 
            Let's create something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-white">Let's Connect</h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="flex items-center space-x-4 text-white/90 hover:text-white transition-colors duration-200 group"
                  >
                    <div className="p-3 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors duration-200">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm text-white/70">{item.title}</div>
                      <div className="font-medium">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">Follow Me</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/10 rounded-lg text-white/90 hover:bg-white/20 hover:text-white transition-all duration-200 hover:scale-105"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-3 text-white">Why Work With Me?</h4>
              <ul className="space-y-2 text-white/90 text-sm">
                <li>• 2.9+ years of professional software development experience</li>
                <li>• Expertise in .NET Core, ReactJS, and modern web technologies</li>
                <li>• Proven track record of system optimization and performance improvement</li>
                <li>• Experience in mentoring junior developers and agile delivery</li>
                <li>• Published research in IEEE Xplore digital library</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-white/95 backdrop-blur-sm border-white/20 animate-slide-up">
            <CardHeader>
              <CardTitle className="text-2xl text-navy">Send a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="text-sm font-medium text-gray-700 block mb-2">
                    First Name
                  </label>
                  <Input 
                    id="firstName"
                    placeholder="John" 
                    className="border-gray-300 focus:border-primary focus:ring-primary"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="text-sm font-medium text-gray-700 block mb-2">
                    Last Name
                  </label>
                  <Input 
                    id="lastName"
                    placeholder="Doe" 
                    className="border-gray-300 focus:border-primary focus:ring-primary"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="text-sm font-medium text-gray-700 block mb-2">
                  Email
                </label>
                <Input 
                  id="email"
                  type="email" 
                  placeholder="john.doe@example.com" 
                  className="border-gray-300 focus:border-primary focus:ring-primary"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="text-sm font-medium text-gray-700 block mb-2">
                  Subject
                </label>
                <Input 
                  id="subject"
                  placeholder="Project Inquiry" 
                  className="border-gray-300 focus:border-primary focus:ring-primary"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="text-sm font-medium text-gray-700 block mb-2">
                  Message
                </label>
                <Textarea 
                  id="message"
                  placeholder="Tell me about your project..." 
                  rows={5}
                  className="border-gray-300 focus:border-primary focus:ring-primary"
                />
              </div>
              
              <Button 
                size="lg" 
                className="w-full bg-gradient-to-r from-navy to-blue-primary hover:from-navy-light hover:to-blue-light"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;