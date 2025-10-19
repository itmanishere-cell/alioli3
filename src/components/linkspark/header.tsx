import Image from "next/image";
import { pageData } from "@/lib/linkspark-data";
import { Logo } from './logo';

// ============================================================================
// CUSTOMIZATION: Logo
// ============================================================================
// The header section of the page contains the logo.
// To replace the placeholder logo, edit the SVG content in:
// `src/components/linkspark/logo.tsx`
// The profile image can be changed in `src/lib/linkspark-data.ts`.
// ============================================================================
export function Header() {
  const profileImage = pageData.header.profileImageUrl;

  return (
    <header className="w-full flex flex-col items-center space-y-4">
      {profileImage && (
         <div className="relative h-24 w-24">
            <Image
                src={profileImage}
                alt="Profile Avatar"
                width={96}
                height={96}
                className="rounded-full object-cover border-4 border-background shadow-lg"
                priority
            />
         </div>
      )}
      <div className="flex justify-center" aria-label="LinkSpark Logo">
        <div className="h-10 w-auto">
          <Logo />
        </div>
      </div>
    </header>
  );
}
