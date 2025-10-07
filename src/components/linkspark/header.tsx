import { Logo } from './logo';

// ============================================================================
// CUSTOMIZATION: Logo
// ============================================================================
// The header section of the page contains the logo.
// To replace the placeholder logo, edit the SVG content in:
// `src/components/linkspark/logo.tsx`
// ============================================================================
export function Header() {
  return (
    <header className="w-full">
      <div className="flex justify-center py-4" aria-label="LinkSpark Logo">
        <div className="h-12 w-auto">
          <Logo />
        </div>
      </div>
    </header>
  );
}
