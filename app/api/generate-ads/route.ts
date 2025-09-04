import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || 'dummy-key-for-build',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });
}

interface GeneratedAd {
  id: string;
  imageUrl: string;
  platform: 'tiktok' | 'instagram' | 'farcaster';
  textOverlay: string;
  status: 'generated';
}

export async function POST(request: NextRequest) {
  try {
    const { productImage } = await request.json();

    if (!productImage) {
      return NextResponse.json(
        { error: 'Product image is required' },
        { status: 400 }
      );
    }

    // Generate ad variations using AI
    const adPrompts = [
      {
        platform: 'tiktok' as const,
        prompt: 'Create a catchy, trendy ad copy for TikTok that appeals to Gen Z. Include emojis and trending language.',
      },
      {
        platform: 'instagram' as const,
        prompt: 'Create an aesthetic, aspirational ad copy for Instagram. Focus on lifestyle and visual appeal.',
      },
      {
        platform: 'farcaster' as const,
        prompt: 'Create a crypto-native, community-focused ad copy for Farcaster. Appeal to Web3 enthusiasts.',
      },
    ];

    const generatedAds: GeneratedAd[] = [];

    // Generate text overlays for each platform
    for (const adPrompt of adPrompts) {
      try {
        const openai = getOpenAIClient();
        const completion = await openai.chat.completions.create({
          model: 'google/gemini-2.0-flash-001',
          messages: [
            {
              role: 'system',
              content: 'You are an expert social media copywriter. Create compelling ad copy that converts.',
            },
            {
              role: 'user',
              content: `${adPrompt.prompt}\n\nKeep it under 50 characters for overlay text. Make it punchy and action-oriented.`,
            },
          ],
          max_tokens: 100,
          temperature: 0.8,
        });

        const textOverlay = completion.choices[0]?.message?.content?.trim() || 'Amazing Product!';

        generatedAds.push({
          id: Math.random().toString(36).substring(2),
          imageUrl: '', // In a real app, this would be the generated/processed image URL
          platform: adPrompt.platform,
          textOverlay,
          status: 'generated',
        });
      } catch (error) {
        console.error(`Failed to generate ad for ${adPrompt.platform}:`, error);
        // Fallback ad
        generatedAds.push({
          id: Math.random().toString(36).substring(2),
          imageUrl: '',
          platform: adPrompt.platform,
          textOverlay: getDefaultCopy(adPrompt.platform),
          status: 'generated',
        });
      }
    }

    // Generate growth suggestions
    const growthSuggestions = await generateGrowthSuggestions();

    return NextResponse.json({
      ads: generatedAds,
      growthSuggestions,
    });
  } catch (error) {
    console.error('Ad generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate ads' },
      { status: 500 }
    );
  }
}

function getDefaultCopy(platform: string): string {
  const defaults = {
    tiktok: '🔥 You NEED this! #MustHave',
    instagram: '✨ Elevate your style',
    farcaster: '🚀 Built different. For builders.',
  };
  return defaults[platform as keyof typeof defaults] || 'Amazing Product!';
}

async function generateGrowthSuggestions(): Promise<string[]> {
  try {
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a growth hacking expert specializing in social media marketing. Provide actionable, specific advice.',
        },
        {
          role: 'user',
          content: 'Generate 3 specific, actionable growth tactics for testing product ads on social media. Keep each suggestion under 100 characters.',
        },
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    const suggestions = completion.choices[0]?.message?.content
      ?.split('\n')
      .filter(line => line.trim().length > 0)
      .slice(0, 3) || [];

    return suggestions.length > 0 ? suggestions : [
      'Test your ads during peak hours (7-9pm) for maximum engagement',
      'Add trending audio to TikTok versions for algorithm boost',
      'A/B test different headline styles: question vs statement vs emoji-heavy',
    ];
  } catch (error) {
    console.error('Failed to generate growth suggestions:', error);
    return [
      'Test your ads during peak hours (7-9pm) for maximum engagement',
      'Add trending audio to TikTok versions for algorithm boost',
      'A/B test different headline styles: question vs statement vs emoji-heavy',
    ];
  }
}
