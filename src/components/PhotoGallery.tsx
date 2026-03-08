import { useState } from "react";
import { photos, Photo } from "@/lib/photoData";
import { useCart } from "@/lib/cartStore";
import { ShoppingCart, Check } from "lucide-react";
import Lightbox from "./Lightbox";
import { toast } from "sonner";

const PhotoGallery = () => {
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const { items, addItem } = useCart();

  const openLightbox = (photo: Photo, index: number) => {
    setLightboxPhoto(photo);
    setLightboxIndex(index);
  };

  const navigateLightbox = (dir: number) => {
    const newIndex = (lightboxIndex + dir + photos.length) % photos.length;
    setLightboxIndex(newIndex);
    setLightboxPhoto(photos[newIndex]);
  };

  const isInCart = (id: string) => items.some((i) => i.photo.id === id);

  return (
    <>
      <section id="gallery" className="container mx-auto px-4 py-16">
        <h2 className="mb-2 font-display text-3xl font-bold uppercase tracking-wide text-foreground">
          Gallery
        </h2>
        <p className="mb-10 text-muted-foreground">Click any photo to view full size</p>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative mb-4 break-inside-avoid overflow-hidden rounded-lg border border-border bg-card cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                onClick={() => openLightbox(photo, index)}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {photo.category}
                </p>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {photo.title}
                </h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-lg font-bold text-foreground">${photo.price}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isInCart(photo.id)) {
                        addItem(photo);
                        toast.success(`"${photo.title}" added to cart`);
                      }
                    }}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold uppercase transition-colors ${
                      isInCart(photo.id)
                        ? "bg-muted text-muted-foreground"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    {isInCart(photo.id) ? (
                      <>
                        <Check className="h-3 w-3" /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-3 w-3" /> Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {lightboxPhoto && (
        <Lightbox
          photo={lightboxPhoto}
          onClose={() => setLightboxPhoto(null)}
          onPrev={() => navigateLightbox(-1)}
          onNext={() => navigateLightbox(1)}
        />
      )}
    </>
  );
};

export default PhotoGallery;
