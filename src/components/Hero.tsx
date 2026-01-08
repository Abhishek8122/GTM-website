import React from 'react';
import { ChevronDown } from 'lucide-react';
import { baseUrl } from '../lib/base-url';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video - Replace this URL with your video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
        {/* Fallback: Add your video file to public/videos/hero-background.mp4 */}
      </video>
      
      {/* Video Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Groove The Moves
          </span>
        </h1>
        
        <p className="text-xl md:text-3xl mb-8 text-foreground/90 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200 font-heading">
          Where Passion Meets Rhythm
        </p>
        
        <p className="text-lg md:text-xl mb-12 text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          Experience the art of dance with professional training, vibrant community, and unforgettable performances
        </p>

        <div className="flex gap-4 justify-center flex-wrap animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
          <a
            href={`${baseUrl}/join`}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/50"
          >
            Join Now
          </a>
          <a
            href={`${baseUrl}/about`}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown size={32} className="text-foreground/60" />
      </div>
    </section>
  );
};

export default Hero;
