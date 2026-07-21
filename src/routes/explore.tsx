import { useInfiniteQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Heart, ThumbsDown, ThumbsUp } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import MainTag from "#/components/layouts/MainTag";
import { Card } from "#/components/ui/card";
import { Skeleton } from "#/components/ui/skeleton";
import { getCatImages } from "#/lib/catApi/catApi";

export const Route = createFileRoute("/explore")({
  component: RouteComponent,
  head: () => {
    return {

      meta: [
        {
          name: 'description',
          content: 'Explore a collection of adorable cats from around the world',
        },
        {
          title: "Purrpix | Explore Cats",

        }],
    }
  },
});


function RouteComponent() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);


  const {
    data,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["cat-images"],
    queryFn: ({ pageParam }) => getCatImages(pageParam, 10),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _, pageParam) =>
      lastPage.length ? pageParam + 1 : undefined,
  });

  const images = useMemo(() => {
    return data?.pages.flat() || [];
  }, [data]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px" }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const open = useCallback((url: string) => {
    setSelectedImage(url);
  }, []);

  const close = useCallback(() => {
    setSelectedImage(null);

  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedImage) {
        close();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [selectedImage, close]);

  return (
    <LayoutGroup

    >
      <MainTag className="columns-2 gap-4 p-4  md:max-w-full! lg:columns-3 xl:columns-4">
        {isLoading && (
          <CatsGridSkeleton />
        )}

        {images.map((image) => (
          <CatImage key={image.id} url={image.url} onOpen={open} />
        ))}

        <div ref={loaderRef} className="py-8 text-center">
          {isFetchingNextPage && <CatsGridSkeleton />}
          {!hasNextPage && images.length > 0 && (
            <p className="text-muted-foreground">No more cats to load</p>
          )}
        </div>
      </MainTag>

      <AnimatePresence mode="wait">
        {selectedImage && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/80 z-50 backdrop-blur-sm"
              onClick={close}
            />
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img

                layoutId={selectedImage}
                src={selectedImage}
                alt="Cat"
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.1 }}
                className="absolute right-6 top-6 rounded-md bg-input/20  px-4 py-3 text-background backdrop-blur transition-colors hover:bg-input/30"
                onClick={close}
              >
                ✕
              </motion.button>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}

type CatImageProps = {
  url: string;
  onOpen: (url: string) => void;
};

const CatImage = memo(({ url, onOpen }: CatImageProps) => {
  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onClick={() => onOpen(url)}
      className="break-inside-avoid mb-4 w-full outline-none"
      type="button"
    >
      <motion.img
        layoutId={url}
        src={url}
        alt="Cat"
        className="rounded-lg w-full hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </motion.button>
  );
});


function CatsGridSkeleton() {
  return (
    Array.from({ length: 8 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
      <Card key={`skeleton-grid-${i}`} className=" w-full rounded-xl mb-4" >
        <Skeleton className="h-96 w-full" />


      </Card>
    ))
  );
}