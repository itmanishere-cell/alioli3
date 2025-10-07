import { Send, Instagram, MessageCircle, ChevronRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ElementType } from 'react';

// ============================================================================
// CUSTOMIZATION: Social & Contact Links
// ============================================================================
// Add, remove, or edit the links in the `links` array below.
// - `label`: The text displayed on the card.
// - `href`: The URL the card links to.
// - `Icon`: The icon from `lucide-react` to display.
//           (Import new icons from 'lucide-react' as needed).
// - `customClasses`: (Optional) Add custom Tailwind classes for specific links.
// ============================================================================
const links: { label: string; href: string; Icon: LucideIcon; customClasses?: string }[] = [
  {
    label: 'Telegram',
    href: 'https://t.me/your-username',
    Icon: Send,
    customClasses: 'bg-blue-500 hover:bg-blue-600 text-white rounded-[15px]',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/your-username',
    Icon: Instagram,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/15551234567', // Use your full phone number with country code
    Icon: MessageCircle,
    customClasses: 'bg-green-500 hover:bg-green-600 text-white rounded-[15px]',
  },
];

export function LinkCards() {
  return (
    <section aria-labelledby="links-heading">
      <h2 id="links-heading" className="sr-only">
        Social and Contact Links
      </h2>
      <div className="flex flex-col gap-4">
        {links.map(({ label, href, Icon, customClasses }) => {
          const isCustom = !!customClasses;
          return (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group p-4 flex items-center transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isCustom
                  ? cn(customClasses, 'border-transparent')
                  : "glass-card hover:border-accent"
              )}
            >
              <Icon
                className={cn(
                  "h-6 w-6 mr-4",
                  isCustom ? 'text-white' : 'text-primary'
                )}
                aria-hidden="true"
              />
              <span className={cn(
                "flex-grow font-medium",
                isCustom ? 'text-white' : 'text-foreground'
              )}>
                {label}
              </span>
              <ChevronRight
                className={cn(
                  "h-5 w-5 transition-transform group-hover:translate-x-1",
                  isCustom ? 'text-white/70 group-hover:text-white' : 'text-muted-foreground group-hover:text-accent'
                )}
              />
            </a>
          );
        })}
      </div>
    </section>
  );
}