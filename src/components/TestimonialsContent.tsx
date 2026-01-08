import React from 'react';
import { Quote, Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';

// Sample data - In production, this would come from CMS
const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Contemporary Dance Student',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    rating: 5,
    text: 'Groove The Moves transformed my passion for dance into a lifelong journey. The instructors are incredibly supportive and talented. I\'ve grown so much as a dancer and gained confidence I never knew I had!',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Hip-Hop Enthusiast',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    rating: 5,
    text: 'Best dance studio in the city! The energy here is unmatched. I joined as a complete beginner and now I\'m competing at national levels. The community is like family.',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Bollywood & Classical Dancer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    rating: 5,
    text: 'The variety of dance styles offered is amazing. I\'ve trained in both Bollywood and Contemporary here. Every class is thoughtfully designed and the choreography is top-notch!',
  },
  {
    id: 4,
    name: 'David Martinez',
    role: 'Ballet Student',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    rating: 5,
    text: 'As someone who started ballet late, I was nervous. But the instructors here are patient and encouraging. They push you to excel while creating a supportive environment.',
  },
  {
    id: 5,
    name: 'Emily Thompson',
    role: 'Parent of Student',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    rating: 5,
    text: 'My daughter has been attending classes for 3 years and her growth has been remarkable. The studio is professional, clean, and the staff genuinely cares about each student\'s progress.',
  },
  {
    id: 6,
    name: 'Alex Rivera',
    role: 'Competition Team Member',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    rating: 5,
    text: 'The competition training here is world-class. We\'ve won multiple awards under the guidance of our amazing choreographers. If you\'re serious about dance, this is the place!',
  },
  {
    id: 7,
    name: 'Lisa Anderson',
    role: 'Adult Dance Student',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
    rating: 5,
    text: 'I always wanted to learn dance but thought I was too old. Groove The Moves proved me wrong! The adult classes are fun, challenging, and I\'ve made wonderful friends.',
  },
  {
    id: 8,
    name: 'Ryan Cooper',
    role: 'Jazz & Musical Theater',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    rating: 5,
    text: 'The musical theater program is phenomenal! I\'ve learned so much about performance, not just technique. The instructors bring out the performer in everyone.',
  },
];

const TestimonialsContent = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Quote className="w-20 h-20 mx-auto mb-6 text-primary" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
              What Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Dancers Say</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              Hear from our amazing community of dancers and their families
            </p>
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative p-8 md:p-12 rounded-3xl border-2 border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5">
              <Quote className="absolute top-4 left-4 w-16 h-16 text-primary/20" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonials[0].image}
                    alt={testimonials[0].name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-primary"
                  />
                  <div>
                    <h3 className="text-2xl font-bold font-heading">{testimonials[0].name}</h3>
                    <p className="text-primary font-semibold">{testimonials[0].role}</p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(testimonials[0].rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground italic leading-relaxed">
                  "{testimonials[0].text}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              More Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of satisfied dancers who've found their passion at Groove The Moves
            </p>
          </div>

          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.slice(1).map((testimonial) => (
                <CarouselItem key={testimonial.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="h-full p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-primary/50"
                      />
                      <div>
                        <h4 className="font-bold font-heading">{testimonial.name}</h4>
                        <p className="text-sm text-primary font-semibold">{testimonial.role}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                      ))}
                    </div>

                    <p className="text-muted-foreground italic text-sm leading-relaxed">
                      "{testimonial.text}"
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Happy Students' },
              { value: '4.9/5', label: 'Average Rating' },
              { value: '10+', label: 'Years of Excellence' },
              { value: '95%', label: 'Student Retention' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all">
                <div className="text-5xl font-bold mb-2 font-heading bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Become Part of Our Story
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our vibrant community and create your own success story
          </p>
          <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105">
            Start Your Journey
          </button>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsContent;
