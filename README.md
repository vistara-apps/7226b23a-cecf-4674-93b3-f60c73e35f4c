# AdSpark AI - Base Mini App

Transform a single product image into multiple social media ad variations, instantly.

## Features

- **AI Ad Remixing**: Upload a product image and get 3-5 distinct ad creatives
- **Platform-Specific Adaptation**: Optimized for TikTok, Instagram, and Farcaster
- **Automated Social Posting**: Direct posting to connected social accounts
- **AI Growth Hacking Agent**: Get actionable growth suggestions

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys for OpenRouter/OpenAI and other services.

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit `http://localhost:3000`

## Environment Setup

### Required API Keys

- **OpenRouter API Key**: For AI-powered ad generation
- **OnchainKit API Key**: For Base wallet integration (optional)

### Optional Services

- **Supabase**: For data persistence
- **Privy**: For enhanced authentication
- **Farcaster API**: For posting to Farcaster
- **Pinata**: For IPFS storage

## Architecture

### Tech Stack
- **Frontend**: Next.js 15 + React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base + OnchainKit + Wagmi
- **AI**: OpenRouter/OpenAI GPT models
- **Authentication**: Wagmi + OnchainKit wallets

### Key Components
- `ImageUploader`: Drag-and-drop image upload
- `AdCard`: Display and manage generated ads
- `AgentResponse`: Show AI growth suggestions
- `CTAButton`: Consistent button styling

### API Routes
- `/api/generate-ads`: Generate AI ad variations
- `/api/post-ad`: Post ads to social platforms

## Business Model

- **Pay-per-spin**: $0.10 per ad generation
- **Bulk pricing**: Discounts for larger purchases
- **Free tier**: 5 spins per day

## Development

The app follows a modular architecture with:
- Strict TypeScript typing
- Custom design system with CSS variables
- Responsive design for mobile and desktop
- Proper error handling and loading states

## Deployment

Ready for deployment on Vercel, Netlify, or any Node.js hosting platform.

## License

MIT License - see LICENSE file for details.
