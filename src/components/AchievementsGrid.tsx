import React, { useState } from 'react';
import { Trophy, Medal, Award, Calendar } from 'lucide-react';

// Sample data - In production, this would come from CMS
const achievementsData = [
  {
    id: 1,
    title: 'National Dance Championship 2024',
    description: 'Our senior team secured 1st place in the Contemporary Dance category at the National Dance Championship, competing against 50+ teams nationwide.',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80',
    date: '2024-03-15',
    category: 'Competition',
  },
  {
    id: 2,
    title: 'International Hip-Hop Battle Victory',
    description: 'Team GTM won the grand prize at the International Hip-Hop Battle in Los Angeles, showcasing incredible energy and creativity.',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80',
    date: '2024-01-20',
    category: 'Competition',
  },
  {
    id: 3,
    title: 'Best Choreography Award',
    description: 'Our instructor received the Best Choreography Award at the Regional Dance Festival for an innovative fusion piece.',
    image: 'https://images.unsplash.com/photo-1545224144-b38cd309ef69?w=800&q=80',
    date: '2023-11-10',
    category: 'Recognition',
  },
  {
    id: 4,
    title: 'State Level Ballet Competition - Gold',
    description: 'Our ballet division earned Gold medals in both Junior and Senior categories at the State Level Ballet Competition.',
    image: 'https://images.unsplash.com/photo-1518292924-ac0c1924b4e2?w=800&q=80',
    date: '2023-09-05',
    category: 'Competition',
  },
  {
    id: 5,
    title: 'Community Impact Award',
    description: 'Groove The Moves received recognition for outstanding contribution to arts education in the community.',
    image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=800&q=80',
    date: '2023-07-22',
    category: 'Recognition',
  },
  {
    id: 6,
    title: 'Youth Dance Festival Champions',
    description: 'Our youth ensemble won first place at the Annual Youth Dance Festival with a spectacular performance.',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
    date: '2023-05-18',
    category: 'Competition',
  },
];

const AchievementsGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Competition', 'Recognition'];

  const filteredAchievements =
    selectedCategory === 'All'
      ? achievementsData
      : achievementsData.filter((a) => a.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-yellow-500/20 via-orange-500/10 to-red-500/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Trophy className="w-20 h-20 mx-auto mb-6 text-yellow-500 animate-bounce" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
              Our <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">Achievements</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              Celebrating excellence, dedication, and the incredible journey of our dancers
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-background border-b border-border sticky top-20 z-40 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-4 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-button font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                    : 'bg-muted text-muted-foreground hover:bg-accent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {filteredAchievements.length === 0 ? (
            <div className="text-center py-20">
              <Award className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-xl text-muted-foreground">No achievements found in this category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAchievements.map((achievement, index) => (
                <div
                  key={achievement.id}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-yellow-500/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-10"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationDuration: '600ms',
                  }}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-yellow-500/20 to-orange-500/20">
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-500 text-yellow-950 rounded-full text-sm font-semibold">
                      {achievement.category}
                    </div>

                    {/* Trophy Icon Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <Medal className="text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity scale-0 group-hover:scale-100 duration-300" size={48} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar size={16} />
                      <span>{new Date(achievement.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 font-heading group-hover:text-yellow-500 transition-colors">
                      {achievement.title}
                    </h3>
                    
                    <p className="text-muted-foreground line-clamp-3">
                      {achievement.description}
                    </p>

                    {/* Read More Indicator */}
                    <div className="mt-4 flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                      View Details <span className="ml-2">→</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-500/10 via-orange-500/5 to-red-500/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: 'Competitions Won', value: '50+', icon: Trophy },
              { label: 'Awards Received', value: '100+', icon: Award },
              { label: 'Gold Medals', value: '75+', icon: Medal },
              { label: 'Years of Excellence', value: '10+', icon: Calendar },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center p-8 rounded-2xl border border-border bg-card hover:border-yellow-500/50 transition-all hover:scale-105">
                  <Icon className="w-12 h-12 mx-auto mb-4 text-yellow-500" />
                  <div className="text-4xl font-bold mb-2 font-heading text-yellow-500">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AchievementsGrid;
