import React, { useState } from 'react';
import { MessageCircle, Phone, Instagram, Youtube, X } from 'lucide-react';

const FloatingSocial = () => {
  const [isOpen, setIsOpen] = useState(false);

  const socialLinks = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: 'https://wa.me/7559983633',
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      icon: Phone,
      label: 'Call Us',
      href: 'tel:+917559983633',
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/groove_the_moves_',
      color: 'bg-pink-500 hover:bg-pink-600',
    },
    {
      icon: Youtube,
      label: 'YouTube',
      href: 'https://www.youtube.com/@Groove_the_moves',
      color: 'bg-red-500 hover:bg-red-600',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Social Links */}
      <div
        className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {socialLinks.map((social) => {
          const Icon = social.icon;
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${social.color} text-white p-3 rounded-full shadow-lg transition-all hover:scale-110 flex items-center gap-2 group`}
              aria-label={social.label}
            >
              <Icon size={24} />
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
                {social.label}
              </span>
            </a>
          );
        })}
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${
          isOpen ? 'bg-gray-500 hover:bg-gray-600' : 'bg-primary hover:bg-primary/90'
        } text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center`}
        aria-label="Toggle social menu"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export default FloatingSocial;
