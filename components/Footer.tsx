import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-neutral-400 py-16 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand */}
        <div className="space-y-4">
            <h3 className="font-display text-2xl text-ember-100">AGADIR</h3>
            <p className="font-serif italic text-sm max-w-xs">
                "Smoke is the soul of the wood, released by fire."
            </p>
            <div className="flex gap-4 pt-4">
                <Instagram className="w-5 h-5 hover:text-amber-500 cursor-pointer transition-colors" />
                <Facebook className="w-5 h-5 hover:text-amber-500 cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 hover:text-amber-500 cursor-pointer transition-colors" />
            </div>
        </div>

        {/* Contact */}
        <div className="space-y-4">
            <h4 className="text-amber-700 text-xs uppercase tracking-widest">Contact</h4>
            <div className="flex items-start gap-3 text-sm font-sans">
                <MapPin className="w-4 h-4 mt-1 text-amber-600" />
                <span>128 Rue des Oudayas,<br/>Agadir 80000, Morocco</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-sans">
                <Phone className="w-4 h-4 text-amber-600" />
                <span>+212 528 222 333</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-sans">
                <Mail className="w-4 h-4 text-amber-600" />
                <span>reservations@agadirsmoke.com</span>
            </div>
        </div>

        {/* Hours */}
        <div className="space-y-4">
            <h4 className="text-amber-700 text-xs uppercase tracking-widest">Hours</h4>
            <div className="flex justify-between text-sm font-sans border-b border-neutral-900 pb-2">
                <span>Mon - Thu</span>
                <span>5:00 PM - 11:00 PM</span>
            </div>
            <div className="flex justify-between text-sm font-sans border-b border-neutral-900 pb-2">
                <span>Fri - Sat</span>
                <span>5:00 PM - 1:00 AM</span>
            </div>
            <div className="flex justify-between text-sm font-sans pb-2">
                <span>Sunday</span>
                <span>4:00 PM - 10:00 PM</span>
            </div>
        </div>
      </div>
      <div className="mt-16 text-center text-xs text-neutral-600 uppercase tracking-widest">
        © 2024 Agadir Smoke & Ember. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;