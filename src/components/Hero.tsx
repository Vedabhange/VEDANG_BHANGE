import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';
import heroPortrait from '@/assets/Profile Img.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      {/* Background with gradient overlay */}
     
      
      {/* Content */}
        <div className="container mx-auto px-6 relative z-10 flex justify-end items-center">
          {/* Vertical portrait image (hidden on very small screens) */}
          <div className="hidden sm:block mr-8">
            <img
              src={heroPortrait}
              alt="Vedang portrait"
              className="h-72 w-auto rounded-lg shadow-lg object-cover"
              style={{ aspectRatio: '3 / 4' }}
            />
          </div>

        <div className="text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-light to-accent bg-clip-text text-transparent">
              Vedang Bhange
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Software Engineer specializing in .NET Core, ReactJS, and modern web technologies. 
            Passionate about building scalable solutions and mentoring junior developers.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="bg-white text-navy hover:bg-white/90 font-semibold"
            >
              View My Work
            </Button>
            <Button 
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="bg-white text-navy hover:bg-white/90 font-semibold "
            >
              Get in Touch
            </Button>
          </div>
          
          <div className="flex justify-center space-x-6 mb-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <a href="https://github.com/Vedabhange" className="text-white/80 hover:text-white transition-colors p-2">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/vedang-bhange/" className="text-white/80 hover:text-white transition-colors p-2">
              <Linkedin size={24} />
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors p-2">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('about')}
          className="text-white/80 hover:text-white transition-colors"
        >
          <ArrowDown size={24} />
        </button>
      </div>
    </section>
  );
};

export default Hero;