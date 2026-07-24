import React from 'react';
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp, FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa';

export const SocialLinks = () => {
  const socials = [
    { icon: FaFacebookF, href: '#', label: 'Facebook', color: 'hover:bg-[#1877F2]' },
    { icon: FaInstagram, href: '#', label: 'Instagram', color: 'hover:bg-[#E4405F]' },
    { icon: FaYoutube, href: '#', label: 'YouTube', color: 'hover:bg-[#FF0000]' },
    { icon: FaWhatsapp, href: '#', label: 'WhatsApp', color: 'hover:bg-[#25D366]' },
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn', color: 'hover:bg-[#0A66C2]' },
    { icon: FaTelegramPlane, href: '#', label: 'Telegram', color: 'hover:bg-[#229ED9]' },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {socials.map((social) => {
        const Icon = social.icon;
        return (
          <a
            key={social.label}
            href={social.href}
            aria-label={social.label}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 ${social.color} hover:text-white hover:border-transparent`}
          >
            <Icon size={18} />
          </a>
        );
      })}
    </div>
  );
};
