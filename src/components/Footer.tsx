import React from 'react';
import { Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import { baseUrl } from '../lib/base-url';

const Footer = () => {
  const socialLinks = [
    {
      icon: Instagram,
      href: 'https://www.instagram.com/groove_the_moves_',
      label: 'Instagram',
      color: 'hover:text-pink-500',
    },
    {
      icon: Youtube,
      href: 'https://www.youtube.com/@Groove_the_moves',
      label: 'YouTube',
      color: 'hover:text-red-500',
    },
    {
      icon: Phone,
      href: 'https://wa.me/7559983633',
      label: 'WhatsApp',
      color: 'hover:text-green-500',
    },
    {
      icon: Mail,
      href: 'mailto:groovethemoves1@gmail.com',
      label: 'Email',
      color: 'hover:text-blue-500',
    },
  ];

  const quickLinks = [
    { label: 'Home', href: `${baseUrl}/` },
    { label: 'About Us', href: `${baseUrl}/about` },
    { label: 'Services', href: `${baseUrl}/services` },
    { label: 'Events', href: `${baseUrl}/events` },
    { label: 'Contact', href: `${baseUrl}/contact` },
    { label: 'Join Now', href: `${baseUrl}/join` },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold font-heading mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Groove The Moves
            </h3>
            <p className="text-muted-foreground mb-6">
              Where passion meets rhythm. Join us in celebrating the art of dance and creating unforgettable memories.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-muted rounded-full flex items-center justify-center transition-all hover:scale-110 ${social.color}`}
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 font-heading">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 font-heading">Get in Touch</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-primary" />
                <span>Groove The Moves, Chunnambuthara, Vadakkanthara, Palakkad, Kerala 678012</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={20} className="text-primary" />
                <a href="tel:+917559983633" className="text-muted-foreground hover:text-primary transition-colors">
                  +91 7559983633
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={20} className="text-primary" />
                <a href="mailto:groovethemoves1@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  groovethemoves1@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Groove The Moves. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
