import React from 'react';
import { MessageSquare } from 'lucide-react';

interface MobileContactCtaProps {
  onContactClick: () => void;
}

/**
 * Unobtrusive persistent mobile-only contact action.
 * Combined height with the sticky mobile header remains under 15% of viewport height.
 */
export const MobileContactCta: React.FC<MobileContactCtaProps> = ({
  onContactClick,
}) => {
  return (
    <div className="md:hidden fixed bottom-4 right-4 z-30">
      <button
        type="button"
        onClick={onContactClick}
        aria-label="Go to contact enquiry form"
        className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#192F44] text-white border border-[#DEC06B]/55 shadow-[0_10px_28px_rgba(25,47,68,0.3)] inline-flex items-center gap-2 text-xs font-display font-bold tracking-wide hover:bg-[#385E7E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E] focus-visible:ring-offset-2"
      >
        <MessageSquare className="w-4 h-4 text-[#DEC06B]" aria-hidden="true" />
        <span>Let&apos;s Talk</span>
      </button>
    </div>
  );
};
