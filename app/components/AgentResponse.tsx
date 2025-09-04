'use client';

import { cn } from '../lib/utils';

interface AgentResponseProps {
  message: string;
  variant?: 'tip' | 'warning';
}

export function AgentResponse({ message, variant = 'tip' }: AgentResponseProps) {
  const icons = {
    tip: '💡',
    warning: '⚠️',
  };

  const colors = {
    tip: 'border-accent/30 bg-accent/5',
    warning: 'border-yellow-500/30 bg-yellow-500/5',
  };

  return (
    <div className={cn(
      "border rounded-lg p-4 animate-fade-in",
      colors[variant]
    )}>
      <div className="flex items-start gap-3">
        <div className="text-lg flex-shrink-0 mt-0.5">
          {icons[variant]}
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium text-text mb-1">
            AI Growth Agent
          </div>
          <div className="text-sm text-text-secondary leading-relaxed">
            {message}
          </div>
        </div>
      </div>
    </div>
  );
}
