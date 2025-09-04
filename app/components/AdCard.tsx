'use client';

import { useState } from 'react';
import { CTAButton } from './CTAButton';
import { cn } from '../lib/utils';

interface Ad {
  id: string;
  imageUrl: string;
  platform: 'tiktok' | 'instagram' | 'farcaster';
  textOverlay: string;
  status: 'generated' | 'posted' | 'rejected';
}

interface AdCardProps {
  ad: Ad;
  onPost: (platform: string) => void;
  variant?: 'generated' | 'toPost';
}

export function AdCard({ ad, onPost, variant = 'generated' }: AdCardProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  const platformColors = {
    tiktok: 'bg-pink-500',
    instagram: 'bg-gradient-to-r from-purple-500 to-pink-500',
    farcaster: 'bg-purple-600',
  };

  const platformIcons = {
    tiktok: '📱',
    instagram: '📷',
    farcaster: '🔵',
  };

  return (
    <div className={cn(
      "card p-4 space-y-4 transition-all duration-200",
      variant === 'toPost' && "ring-2 ring-primary",
      ad.status === 'posted' && "ring-2 ring-green-500"
    )}>
      {/* Platform Badge */}
      <div className="flex justify-between items-start">
        <div className={cn(
          "px-2 py-1 rounded-full text-xs font-medium text-white flex items-center gap-1",
          platformColors[ad.platform]
        )}>
          <span>{platformIcons[ad.platform]}</span>
          {ad.platform.charAt(0).toUpperCase() + ad.platform.slice(1)}
        </div>
        
        {ad.status === 'posted' && (
          <div className="px-2 py-1 bg-green-500 text-white text-xs rounded-full">
            ✓ Posted
          </div>
        )}
      </div>

      {/* Ad Preview */}
      <div className="relative aspect-square bg-surface rounded-lg border border-border overflow-hidden">
        {ad.imageUrl ? (
          <img 
            src={ad.imageUrl} 
            alt="Generated Ad" 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/20 to-primary/20">
            <div className="text-center p-4">
              <div className="text-4xl mb-2">🎨</div>
              <div className="text-sm text-text-secondary">AI Generated Ad</div>
            </div>
          </div>
        )}
        
        {/* Text Overlay Preview */}
        {ad.textOverlay && (
          <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-3">
            <p className="text-sm font-medium">{ad.textOverlay}</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {ad.status === 'generated' && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <CTAButton
              variant="primary"
              onClick={() => onPost(ad.platform)}
              className="flex-1"
              disabled={ad.status === 'posted'}
            >
              Post to {ad.platform.charAt(0).toUpperCase() + ad.platform.slice(1)}
            </CTAButton>
          </div>
          
          <div className="flex gap-2">
            <button 
              className="flex-1 py-2 px-3 text-xs bg-surface border border-border rounded text-text-secondary hover:text-text transition-colors"
              onClick={() => {/* Download functionality */}}
            >
              Download
            </button>
            <button 
              className="flex-1 py-2 px-3 text-xs bg-surface border border-border rounded text-text-secondary hover:text-text transition-colors"
              onClick={() => {/* Edit functionality */}}
            >
              Edit
            </button>
          </div>
        </div>
      )}

      {ad.status === 'posted' && (
        <div className="text-center py-2">
          <p className="text-sm text-green-400">Successfully posted!</p>
          <button className="text-xs text-text-secondary hover:text-text mt-1">
            View Post →
          </button>
        </div>
      )}
    </div>
  );
}
