import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, MapPin, Send, Instagram, Youtube } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

const ContactContent = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 7559983633',
      action: 'tel:+917559983633',
      description: 'Mon-Fri, 9am-9pm',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: 'Chat with us',
      action: 'https://wa.me/7559983633',
      description: 'Quick response',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'groovethemoves1@gmail.com',
      action: 'mailto:groovethemoves1@gmail.com',
      description: 'We reply within 24hrs',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      icon: MapPin,
      title: 'Visit Studio',
      value: 'Groove The Moves, Chunnambuthara, Vadakkanthara, Palakkad, Kerala 678012',
      action: '/location',
      description: 'See location page',
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
  ];

  const socialMedia = [
    {
      icon: Instagram,
      name: 'Instagram',
      handle: '@groovethemoves',
      url: 'https://www.instagram.com/groove_the_moves_',
      color: 'text-pink-500',
    },
    {
      icon: Youtube,
      name: 'YouTube',
      handle: 'Groove The Moves',
      url: 'https://www.youtube.com/@Groove_the_moves',
      color: 'text-red-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <MessageCircle className="w-20 h-20 mx-auto mb-6 text-primary animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
              Get in <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              const isExternal = method.action.startsWith('http');
              
              return (
                <a
                  key={method.title}
                  href={method.action}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-10"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationDuration: '600ms',
                  }}
                >
                  <div className={`w-14 h-14 ${method.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={method.color} size={28} />
                  </div>
                  <h3 className="font-bold text-lg mb-1 font-heading">{method.title}</h3>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">{method.value}</p>
                  <p className="text-xs text-muted-foreground">{method.description}</p>
                </a>
              );
            })}
          </div>

          {/* Form and Info Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div className="order-2 lg:order-1">
              <div className="p-8 rounded-2xl border border-border bg-card">
                <h2 className="text-3xl font-bold mb-2 font-heading">Send us a Message</h2>
                <p className="text-muted-foreground mb-6">Fill out the form below and we'll get back to you shortly.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Your Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 1234567890"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more..."
                      rows={5}
                      className="mt-1"
                    />
                  </div>

                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-500 text-sm">
                      ✓ Message sent successfully! We'll get back to you soon.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm">
                      ✗ Something went wrong. Please try again.
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full"
                    size="lg"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send size={18} className="mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>

            {/* Additional Info */}
            <div className="order-1 lg:order-2 space-y-8">
              {/* FAQ */}
              <div className="p-8 rounded-2xl border border-border bg-card">
                <h3 className="text-2xl font-bold mb-6 font-heading">Quick Answers</h3>
                <div className="space-y-4">
                  {[
                    {
                      q: 'How do I register for classes?',
                      a: 'Visit our Join page, select your preferred batch, and click the WhatsApp or Call button to get started.',
                    },
                    {
                      q: 'Do you offer trial classes?',
                      a: 'Yes! We offer a free trial class for first-time students. Contact us to schedule yours.',
                    },
                    {
                      q: 'What should I wear to class?',
                      a: 'Comfortable athletic wear and appropriate dance shoes. We provide detailed guidelines upon registration.',
                    },
                    {
                      q: 'Can adults join beginner classes?',
                      a: 'Absolutely! We have classes specifically designed for adult beginners of all ages.',
                    },
                  ].map((faq, index) => (
                    <div key={index} className="pb-4 border-b border-border last:border-0">
                      <h4 className="font-semibold mb-2">{faq.q}</h4>
                      <p className="text-sm text-muted-foreground">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="p-8 rounded-2xl border border-border bg-card">
                <h3 className="text-2xl font-bold mb-6 font-heading">Follow Us</h3>
                <p className="text-muted-foreground mb-6">
                  Stay updated with our latest performances, events, and dance content on social media.
                </p>
                <div className="space-y-4">
                  {socialMedia.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 rounded-xl border border-border bg-background hover:border-primary/50 transition-all hover:scale-105"
                      >
                        <div className={`w-12 h-12 bg-muted rounded-full flex items-center justify-center ${social.color}`}>
                          <Icon size={24} />
                        </div>
                        <div>
                          <div className="font-semibold">{social.name}</div>
                          <div className="text-sm text-muted-foreground">{social.handle}</div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-heading">
              Office Hours
            </h2>
            <div className="p-8 rounded-2xl border border-border bg-card">
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <h3 className="font-bold mb-3 font-heading">Phone & In-Person</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monday - Friday</span>
                      <span className="font-semibold">9:00 AM - 9:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Saturday</span>
                      <span className="font-semibold">10:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span className="font-semibold">10:00 AM - 6:00 PM</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold mb-3 font-heading">Email & WhatsApp</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Response Time</span>
                      <span className="font-semibold">Within 24 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">WhatsApp</span>
                      <span className="font-semibold">Quick replies</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Weekdays</span>
                      <span className="font-semibold">Limited support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactContent;
