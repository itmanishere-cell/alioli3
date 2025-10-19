import { MapPin, Phone } from "lucide-react";
import { pageData } from "@/lib/linkspark-data";

// ============================================================================
// DATA SOURCE
// ============================================================================
// This component reads its content from `src/lib/linkspark-data.ts`.
// To edit the business info, please modify that file.
// ============================================================================
const businessInfo = pageData.info;

export function InfoPanel() {
  const mapQuery = encodeURIComponent(businessInfo.address);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <section aria-labelledby="info-panel-heading">
      <div className="glass-card p-6 text-center space-y-4">
        <h2 id="info-panel-heading" className="sr-only">Business Information</h2>
        <p className="text-base text-foreground/80">{businessInfo.description}</p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-base">
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-foreground/90 hover:text-accent transition-colors group"
          >
            <MapPin className="h-4 w-4 text-primary group-hover:text-accent transition-colors" />
            <span>{businessInfo.address}</span>
          </a>
          <a
            href={`tel:${businessInfo.phoneHref}`}
            className="flex items-center gap-2 text-foreground/90 hover:text-accent transition-colors group"
          >
            <Phone className="h-4 w-4 text-primary group-hover:text-accent transition-colors" />
            <span>{businessInfo.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
