import { RefreshCcwDot, Share2, ThumbsDown, ThumbsUp } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Suspense, use, useState, useTransition } from 'react'
import { Button } from '#/components/ui/button'
import {
    Card,

    CardContent,

    CardFooter,


} from '#/components/ui/card'
import { Skeleton } from '#/components/ui/skeleton'
import { getRandomCatImage } from '#/lib/catApi/catApi'





export default function Cat() {
    const [imagePromise, setImagePromise] = useState<Promise<{ url: string, id: string, height: string, width: string }[]>>(() => getRandomCatImage())


    return <section className="space-y-6 space-x-6">
        <AnimatePresence>

            <Card className="transition-shadow  gap-0 py-0 overflow-hidden relative">

                <CardContent className=' p-0 sm:p-0  overflow-hidden   '>
                    <Suspense fallback={
                        <div className="relative w-full h-80 md:h-96  overflow-hidden">

                            <Skeleton className="w-full h-full bg-muted" />
                        </div>
                    }>
                        <CatImage imagePromise={imagePromise} />
                    </Suspense>
                </CardContent>

                <CardFooter className="gap-3 bottom-0">
                    <ReFetchButton
                        onClick={() => setImagePromise(getRandomCatImage())}

                    >

                    </ReFetchButton>


                    <Button size="icon" variant="ghost" className='ml-auto' >
                        <Share2 className="mr-2 h-4 w-4" />
                    </Button>

                </CardFooter>
            </Card>
        </AnimatePresence>

    </section>
}




function CatImage({ imagePromise }: { imagePromise: Promise<{ url: string, id: string, height: string, width: string }[]> }) {
    const image = use(imagePromise)
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    return (
        <div className="relative w-full h-80 md:h-96  overflow-hidden">
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <Skeleton className="w-full h-full bg-muted" />
                </div>
            )}
            {hasError && (
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    Failed to load image
                </div>
            )}
            <motion.img
                key={image[0].url}
                initial={{ y: 300, opacity: 0 }}
                animate={{ y: 0, opacity: isLoading ? 0 : 1 }}
                exit={{ y: 300, opacity: 0 }}
                width={image[0].width}
                height={image[0].height}
                className="w-full h-full object-cover"
                src={image[0].url}
                alt={image[0].id}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                    setIsLoading(false)
                    setHasError(true)
                }}
            />
        </div>
    )
}

function ReFetchButton({ onClick }: { onClick: () => void }) {
    const [isPending, startTransition] = useTransition()
    return (
        <Button
            disabled={isPending}
            onClick={() => startTransition(async () => await onClick())}
            size="lg"
            className=' cursor-pointer'
        >
            <RefreshCcwDot className="mr-2 h-4 w-4" />
            Fetch Random Cat
        </Button>
    )
}


