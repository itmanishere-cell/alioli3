import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { pageData } from '@/lib/linkspark-data';

// ============================================================================
// DATA SOURCE
// ============================================================================
// This component reads its links from `src/lib/linkspark-data.ts`.
// To add, remove, or edit links, please modify that file.
// ============================================================================
const { links } = pageData;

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
                "group rounded-[15px] p-4 flex items-center transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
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
                "flex-grow font-medium text-lg",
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
