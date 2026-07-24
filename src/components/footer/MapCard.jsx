import React from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';

export const MapCard = () => {
  return (
    <div className="w-full h-32 bg-white/5 rounded-xl border border-white/10 overflow-hidden relative group">
      {/* Placeholder for Google Map iframe */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 group-hover:bg-white/5 transition-colors">
        <FaMapMarkerAlt size={24} className="mb-2 text-primary/70 group-hover:text-primary transition-colors" />
        <span className="text-xs font-medium">Google Maps Integration</span>
      </div>
    </div>
  );
};
