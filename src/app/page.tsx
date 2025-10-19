import { Header } from "@/components/linkspark/header";
import { AnimatedHero } from "@/components/linkspark/animated-hero";
import { ImageCarousel } from "@/components/linkspark/image-carousel";
import { LinkCards } from "@/components/linkspark/link-cards";
import { InfoPanel } from "@/components/linkspark/info-panel";
import { FeedbackButton } from "@/components/linkspark/feedback-button";
import { pageData } from "@/lib/linkspark-data";

// ============================================================================
// LINKSPARK PAGE - CUSTOMIZATION GUIDE
// ============================================================================
// This is the main page for your LinkSpark site.
// To customize your page, you will edit the component files located in:
// `src/components/linkspark/`
//
// 1.  TEXT, LINKS, and BUSINESS INFO:
//     - Go to `src/lib/linkspark-data.ts` to edit all the text and links
//       that appear on your page.
//
// 2.  LOGO:
//     - Go to `src/components/linkspark/logo.tsx` to replace the placeholder SVG
//       with your own logo.
//
// 3.  CAROUSEL IMAGES:
//     - Go to `src/lib/placeholder-images.json` to add or change the images
//       displayed in the carousel.
//
// 4.  COLORS & STYLING:
//     - The primary color and other theme variables can be changed in
//       `src/app/globals.css`. Look for the `:root` selector.
// ============================================================================

export default function LinkSparkPage() {
  return (
    <div className="bg-gradient-to-b from-background via-primary/5 to-background min-h-screen">
      <main className="flex flex-col items-center w-full p-4 sm:p-6 md:p-8 space-y-8 font-body">
        <div className="w-full max-w-md mx-auto space-y-8">
          <Header />
          <AnimatedHero />
          <LinkCards />
          <InfoPanel />
          <ImageCarousel />
          <footer className="text-center text-xs text-muted-foreground pt-8 pb-4">
            <p>&copy; {new Date().getFullYear()} {pageData.footer.companyName}. All Rights Reserved.</p>
            <p className="mt-1">Powered by LinkSpark</p>
          </footer>
        </div>
      </main>
      <FeedbackButton />
    </div>
  );
}
