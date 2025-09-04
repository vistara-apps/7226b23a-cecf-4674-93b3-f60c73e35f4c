'use client';

import { useState, useCallback } from 'react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { ImageUploader } from './components/ImageUploader';
import { AdCard } from './components/AdCard';
import { AgentResponse } from './components/AgentResponse';
import { CTAButton } from './components/CTAButton';
import { useAccount } from 'wagmi';

interface GeneratedAd {
  id: string;
  imageUrl: string;
  platform: 'tiktok' | 'instagram' | 'farcaster';
  textOverlay: string;
  status: 'generated' | 'posted' | 'rejected';
}

interface AdCampaign {
  id: string;
  productImage: string;
  generatedAds: GeneratedAd[];
  growthSuggestions: string[];
}

export default function HomePage() {
  const { isConnected } = useAccount();
  const [uploading, setUploading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [campaign, setCampaign] = useState<AdCampaign | null>(null);
  const [spinsRemaining, setSpinsRemaining] = useState(5); // Free spins

  const handleImageUpload = useCallback(async (file: File) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (spinsRemaining <= 0) {
      alert('No spins remaining. Purchase more to continue.');
      return;
    }

    setUploading(true);
    
    try {
      // Convert file to base64 for processing
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Image = e.target?.result as string;
        await generateAdVariations(base64Image);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }, [isConnected, spinsRemaining]);

  const generateAdVariations = async (productImage: string) => {
    setGenerating(true);
    
    try {
      const response = await fetch('/api/generate-ads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productImage }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate ads');
      }

      const data = await response.json();
      
      const newCampaign: AdCampaign = {
        id: Date.now().toString(),
        productImage,
        generatedAds: data.ads,
        growthSuggestions: data.growthSuggestions,
      };

      setCampaign(newCampaign);
      setSpinsRemaining(prev => prev - 1);
    } catch (error) {
      console.error('Generation failed:', error);
      alert('Failed to generate ads. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handlePostAd = async (adId: string, platform: string) => {
    try {
      const response = await fetch('/api/post-ad', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ adId, platform }),
      });

      if (!response.ok) {
        throw new Error('Failed to post ad');
      }

      // Update ad status
      setCampaign(prev => {
        if (!prev) return null;
        return {
          ...prev,
          generatedAds: prev.generatedAds.map(ad =>
            ad.id === adId ? { ...ad, status: 'posted' } : ad
          ),
        };
      });

      alert(`Ad posted to ${platform} successfully!`);
    } catch (error) {
      console.error('Posting failed:', error);
      alert('Failed to post ad. Please try again.');
    }
  };

  const purchaseSpins = async (count: number) => {
    try {
      // This would integrate with Base wallet for payments
      const cost = count * 0.1; // $0.10 per spin
      
      // For demo purposes, just add spins
      setSpinsRemaining(prev => prev + count);
      alert(`Purchased ${count} spins for $${cost.toFixed(2)}`);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border bg-surface/50 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-text">AdSpark AI</h1>
            <p className="text-text-secondary text-sm">Spin Ad Variants & Drive Growth, Instantly</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-text-secondary">
              Spins: <span className="text-primary font-semibold">{spinsRemaining}</span>
            </div>
            <ConnectWallet />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        {!isConnected ? (
          <div className="text-center py-20">
            <div className="card p-8 max-w-md mx-auto">
              <h2 className="text-xl font-semibold mb-4">Welcome to AdSpark AI</h2>
              <p className="text-text-secondary mb-6">
                Connect your wallet to start generating AI-powered ad variations for your products.
              </p>
              <ConnectWallet />
            </div>
          </div>
        ) : !campaign ? (
          <div className="space-y-8">
            {/* Upload Section */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-4">Upload Product Image</h2>
              <p className="text-text-secondary mb-6">
                Upload a single product image and our AI will generate multiple ad variations optimized for social media.
              </p>
              <ImageUploader 
                onUpload={handleImageUpload}
                uploading={uploading || generating}
              />
              {generating && (
                <div className="mt-4 text-center">
                  <div className="inline-flex items-center gap-2 text-primary">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    Generating ad variations...
                  </div>
                </div>
              )}
            </div>

            {/* Pricing Section */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Get More Spins</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-border rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary">10</div>
                  <div className="text-sm text-text-secondary">spins</div>
                  <div className="text-lg font-semibold mt-2">$0.80</div>
                  <CTAButton 
                    variant="secondary"
                    onClick={() => purchaseSpins(10)}
                    className="w-full mt-3"
                  >
                    Buy 10 Spins
                  </CTAButton>
                </div>
                <div className="border border-primary rounded-lg p-4 text-center bg-primary/5">
                  <div className="text-xs bg-primary text-white px-2 py-1 rounded-full mb-2">POPULAR</div>
                  <div className="text-2xl font-bold text-primary">50</div>
                  <div className="text-sm text-text-secondary">spins</div>
                  <div className="text-lg font-semibold mt-2">$3.50</div>
                  <CTAButton 
                    variant="primary"
                    onClick={() => purchaseSpins(50)}
                    className="w-full mt-3"
                  >
                    Buy 50 Spins
                  </CTAButton>
                </div>
                <div className="border border-border rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary">100</div>
                  <div className="text-sm text-text-secondary">spins</div>
                  <div className="text-lg font-semibold mt-2">$8.00</div>
                  <CTAButton 
                    variant="secondary"
                    onClick={() => purchaseSpins(100)}
                    className="w-full mt-3"
                  >
                    Buy 100 Spins
                  </CTAButton>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Generated Ads */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Generated Ad Variations</h2>
                <CTAButton 
                  variant="secondary"
                  onClick={() => setCampaign(null)}
                >
                  Generate New
                </CTAButton>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {campaign.generatedAds.map((ad) => (
                  <AdCard
                    key={ad.id}
                    ad={ad}
                    onPost={(platform) => handlePostAd(ad.id, platform)}
                  />
                ))}
              </div>
            </div>

            {/* Growth Suggestions */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">AI Growth Suggestions</h3>
              <div className="space-y-4">
                {campaign.growthSuggestions.map((suggestion, index) => (
                  <AgentResponse 
                    key={index}
                    message={suggestion}
                    variant="tip"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
