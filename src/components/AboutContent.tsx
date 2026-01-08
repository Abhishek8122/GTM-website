import React from 'react';
import { Target, Eye, Heart, Award } from 'lucide-react';

const AboutContent = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To inspire and empower individuals through the transformative art of dance, fostering creativity, confidence, and community.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the leading dance studio recognized for excellence in training, innovative choreography, and nurturing talented performers.',
    },
    {
      icon: Heart,
      title: 'Our Passion',
      description: 'Dance is our language, our expression, and our way of connecting with the world. We live and breathe the rhythm.',
    },
    {
      icon: Award,
      title: 'Our Excellence',
      description: 'With professional instructors and world-class training methods, we ensure every dancer reaches their full potential.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
              About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Groove The Moves</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              A journey of passion, dedication, and artistic excellence
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 font-heading">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Groove The Moves was founded with a simple yet powerful vision: to create a space where dance transcends boundaries and brings people together. What started as a small studio with a handful of passionate dancers has grown into a thriving community of artists, performers, and dance enthusiasts.
                </p>
                <p>
                  Over the years, we've trained hundreds of dancers, from beginners taking their first steps to professionals competing on international stages. Our journey has been marked by countless performances, competitions, and most importantly, the joy we've shared with our community.
                </p>
                <p>
                  Today, Groove The Moves stands as a testament to the power of dedication, creativity, and the universal language of dance. We continue to push boundaries, explore new styles, and inspire the next generation of dancers.
                </p>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 border border-border">
              <img
                src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80"
                alt="Dance Studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              What Drives Us
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our core values shape everything we do, from teaching to performing
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 font-heading">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Logo Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 font-heading">Our Brand</h2>
            <div className="p-12 rounded-2xl border border-border bg-card">
              <div className="text-6xl font-bold font-heading bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                GTM
              </div>
              <p className="text-2xl font-heading mt-4 text-muted-foreground">Groove The Moves</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Meet Our Instructors
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional dancers and passionate teachers dedicated to your growth
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl"
              >
                <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-accent/20">
                  <img
                    src={`https://images.unsplash.com/photo-${1500000000000 + i * 1000000}?w=400&q=80`}
                    alt={`Instructor ${i}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold font-heading mb-1">Instructor Name</h3>
                  <p className="text-primary font-semibold mb-2">Specialty Dance Style</p>
                  <p className="text-sm text-muted-foreground">
                    Professional dancer with 10+ years of experience
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutContent;
