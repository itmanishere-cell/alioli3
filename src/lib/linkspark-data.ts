import type { LucideIcon } from 'lucide-react';
import { Send, Instagram, MessageCircle } from 'lucide-react';

// ============================================================================
// ALL YOUR DATA IS HERE!
// ============================================================================
// This file contains all the text, links, and other data for your LinkSpark
// page. To change anything on your page, just edit the values below.
// ============================================================================

export const pageData = {
  // ============================================================================
  // HERO SECTION
  // The main headline and tagline for your page.
  // ============================================================================
  hero: {
    headline: "LinkSpark",
    tagline: "Elegance in every click. Your digital storefront, perfected.",
  },

  // ============================================================================
  // SOCIAL & CONTACT LINKS
  // Add, remove, or edit the links that appear on your page.
  // - `label`: The text displayed on the button.
  // - `href`: The URL the button links to.
  // - `Icon`: The icon to display. Import any new icons from 'lucide-react'.
  // - `customClasses`: (Optional) Special styling for a button.
  // ============================================================================
  links: [
    {
      label: 'Telegram',
      href: 'https://t.me/your-username',
      Icon: Send,
      customClasses: 'bg-blue-500 hover:bg-blue-600 text-white',
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com/your-username',
      Icon: Instagram,
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/15551234567', // Use full number with country code
      Icon: MessageCircle,
      customClasses: 'bg-green-500 hover:bg-green-600 text-white',
    },
  ] as { label: string; href: string; Icon: LucideIcon; customClasses?: string }[],

  // ============================================================================
  // BUSINESS INFORMATION
  // Your business description, address, and phone number.
  // ============================================================================
  info: {
    description: "Crafting unique digital experiences with passion and precision. We are a creative studio focused on modern design and accessible user experiences.",
    address: "123 Luxury Lane, Metropolis, 10101",
    phone: "+1 (555) 123-4567",
    phoneHref: "+15551234567"
  },

  // ============================================================================
  // FOOTER
  // The name of your company for the copyright notice.
  // ============================================================================
  footer: {
    companyName: "Your Company Name",
  }
};
