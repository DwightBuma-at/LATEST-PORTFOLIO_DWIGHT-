import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { ProjectImage } from '@/types';

const ARROW_CLASS =
  'static translate-y-0 border-[#E2E2DD] bg-white text-[#2E2D2A] hover:bg-[#F2F2EF] hover:text-[#141413]';

export function ProjectGallery({ title, images }: { title: string; images: ProjectImage[] }) {
  return (
    <Carousel aria-label={`${title} graphics`} opts={{ align: 'start' }}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-geist)] text-[11px] font-semibold tracking-[0.08em] text-[#6B6A65] uppercase">
          Graphics
        </h2>
        <div className="flex gap-2">
          <CarouselPrevious className={ARROW_CLASS} />
          <CarouselNext className={ARROW_CLASS} />
        </div>
      </div>

      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={image.src} className="basis-[70%] sm:basis-1/2 lg:basis-1/3">
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label={`Enlarge graphic ${index + 1} of ${images.length}`}
                  className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:ring-inset"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={1080}
                    height={1350}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              </DialogTrigger>
              <DialogContent className="w-[min(calc(100vw-2rem),calc((100dvh-4rem)*0.8))] max-w-none border-0 bg-transparent p-0 shadow-none sm:max-w-none [&>[data-slot=dialog-close]]:rounded-full [&>[data-slot=dialog-close]]:bg-white [&>[data-slot=dialog-close]]:p-2 [&>[data-slot=dialog-close]]:text-[#141413] [&>[data-slot=dialog-close]]:opacity-100">
                <DialogTitle className="sr-only">
                  {title}, graphic {index + 1} of {images.length}
                </DialogTitle>
                <DialogDescription className="sr-only">{image.alt}</DialogDescription>
                <img
                  src={image.src}
                  alt=""
                  width={1080}
                  height={1350}
                  className="h-auto w-full rounded-2xl"
                />
              </DialogContent>
            </Dialog>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
