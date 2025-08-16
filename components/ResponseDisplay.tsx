import React from 'react';
import type { JuristResponse } from '../types';
import { GavelIcon } from './icons/GavelIcon';
import { BookIcon } from './icons/BookIcon';
import { BrainIcon } from './icons/BrainIcon';
import { CrystalBallIcon } from './icons/CrystalBallIcon';

interface ResponseDisplayProps {
  response: JuristResponse;
}

const ResponseCard: React.FC<{ title: string; content: string; icon: React.ReactNode }> = ({ title, content, icon }) => (
    <div className="bg-bg-card rounded-xl shadow-lg border border-gray-800 overflow-hidden flex flex-col">
        <div className="p-5 bg-black/20 border-b border-gray-700 flex items-center space-x-4">
            {icon}
            <h3 className="text-xl font-serif font-bold text-brand-primary">{title}</h3>
        </div>
        <div className="p-6 prose prose-lg max-w-none text-text-secondary leading-relaxed flex-grow" dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }}>
        </div>
    </div>
);


export const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <ResponseCard 
        title="Legal Perspective" 
        content={response.legalPerspective} 
        icon={<GavelIcon className="h-8 w-8 text-brand-accent" />}
      />
      <ResponseCard 
        title="Biblical Perspective" 
        content={response.biblicalPerspective} 
        icon={<BookIcon className="h-8 w-8 text-brand-accent" />}
      />
       <ResponseCard 
        title="Psychological Perspective" 
        content={response.psychologicalPerspective} 
        icon={<BrainIcon className="h-8 w-8 text-brand-accent" />}
      />
      <ResponseCard 
        title="Astro-Psychic Perspective" 
        content={response.astroPsychicPerspective} 
        icon={<CrystalBallIcon className="h-8 w-8 text-brand-accent" />}
      />
    </div>
  );
};