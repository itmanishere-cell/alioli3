import Image from "next/image";
import { pageData } from "@/lib/linkspark-data";
import { Logo } from './logo';

// ============================================================================
// CUSTOMIZATION: Logo
// ============================================================================
// The header section of the page contains the logo.
// To replace the placeholder logo, edit the SVG content in:
// `src/components/linkspark/logo.tsx`
// The profile image and logo text can be changed in `src/lib/linkspark-data.ts`.
// ============================================================================
export function Header() {
  const { profileImageUrl, logoText } = pageData.header;

  return (
    <header className="w-full flex flex-col items-center space-y-4">
      {profileImageUrl && (
         <div className="relative h-24 w-24">
            <Image
                src={profileImageUrl}
                alt="Profile Avatar"
                width={96}
                height={96}
                className="rounded-full object-cover border-4 border-background shadow-lg"
                priority
            />
         </div>
      )}
      {logoText && (
        <div className="flex justify-center" aria-label="LinkSpark Logo">
          <div className="h-48 w-auto">
            <Logo text={logoText} />
          </div>
        </div>
      )}
    </header>
  );
}
