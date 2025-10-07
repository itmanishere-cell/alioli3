"use client";

import * as React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export function ImageCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    
    const interval = setInterval(() => {
        api.scrollNext();
    }, 4000);

    return () => {
        clearInterval(interval);
        api.off("select", onSelect);
    };
  }, [api]);

  const images = PlaceHolderImages.filter(img => img.id.startsWith("carousel-"));

  if (images.length === 0) {
    return null;
  }

  return (
    <section aria-label="Image gallery">
      <Carousel setApi={setApi} className="w-full relative">
        <CarouselContent>
          {images.map((img, index) => (
            <CarouselItem key={index}>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[15px]">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  data-ai-hint={img.imageHint}
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 448px"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className={cn("!h-10 !w-10 !rounded-full absolute !left-3 bg-background/50 hover:bg-background/80 border-none shadow-none")} />
        <CarouselNext className={cn("!h-10 !w-10 !rounded-full absolute !right-3 bg-background/50 hover:bg-background/80 border-none shadow-none")} />

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
                <button
                    key={index}
                    onClick={() => api?.scrollTo(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={cn(
                        "h-2 w-2 rounded-full transition-all",
                        "bg-white/50 backdrop-blur-sm",
                        current === index ? "w-4 bg-white" : "hover:bg-white/80"
                    )}
                />
            ))}
        </div>
      </Carousel>
    </section>
  );
}
