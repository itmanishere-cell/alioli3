import { Send, Instagram, MessageCircle, ChevronRight, type LucideIcon } from 'lucide-react';
import type { ElementType } from 'react';

// ============================================================================
// CUSTOMIZATION: Social & Contact Links
// ============================================================================
// Add, remove, or edit the links in the `links` array below.
// - `label`: The text displayed on the card.
// - `href`: The URL the card links to.
// - `Icon`: The icon from `lucide-react` to display.
//           (Import new icons from 'lucide-react' as needed).
// - `iconColor`: (Optional) A specific color for the icon.
// ============================================================================
const links: { label: string; href: string; Icon: LucideIcon; iconColor?: string }[] = [
  {
    label: 'Telegram',
    href: 'https://t.me/your-username',
    Icon: Send,
    iconColor: 'text-blue-500',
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
    iconColor: 'text-green-500',
  },
];

export function LinkCards() {
  return (
    <section aria-labelledby="links-heading">
      <h2 id="links-heading" className="sr-only">
        Social and Contact Links
      </h2>
      <div className="flex flex-col gap-4">
        {links.map(({ label, href, Icon, iconColor }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group p-4 flex items-center transition-all duration-300 hover:scale-105 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Icon className={`h-6 w-6 mr-4 ${iconColor || 'text-primary'}`} aria-hidden="true" />
            <span className="flex-grow text-foreground font-medium">{label}</span>
            <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent" />
          </a>
        ))}
      </div>
    </section>
  );
}
