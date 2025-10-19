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
  // HEADER SECTION
  // The profile image that appears at the top of the page.
  // ============================================================================
  header: {
    profileImageUrl: "https://iili.io/K8hABC7.png",
    logoText: "Zeroma",
  },

  // ============================================================================
  // HERO SECTION
  // The main headline and tagline for your page.
  // ============================================================================
  hero: {
    headline: "Zeroma",
    tagline: "Zero limits. Infinite style — Ziroma",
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
    },
  ] as { label: string; href: string; Icon: LucideIcon; customClasses?: string }[],

  // ============================================================================
  // BUSINESS INFORMATION
  // Your business description, address, and phone number.
  // ============================================================================
  info: {
    description: "Tehran - Pasaj Ferdowsi - 322",
    address: "Tehran - Ferdowsi  -322",
    phone: "+98 912 8581992",
    phoneHref: "+98 21 33899765"
  },

  // ============================================================================
  // FOOTER
  // The name of your company for the copyright notice.
  // ============================================================================
  footer: {
    companyName: "Zeroma Style",
  }
};
