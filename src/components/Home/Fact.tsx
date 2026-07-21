import { Lightbulb, RefreshCcwDot, Share2 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Suspense, use, useState, useTransition } from 'react'

import {
    Card,

    CardContent,

    CardFooter,

    CardHeader,
    CardTitle,
} from '#/components/ui/card'
import { getRandomCatFact } from '#/lib/catApi/catApi'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Skeleton } from '../ui/skeleton'





export default function Fact() {
    const [factPromise, setFactPromise] = useState<Promise<{ fact: string, length: number }>>(() => getRandomCatFact())

    return <section className="space-y-6 space-x-6">
        <Card className="backdrop-blur pt-6 border hover:shadow-lg transition-shadow ">
            <CardHeader>
                <CardTitle className="text-primary flex gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    <Badge variant="outline" className=" border-primary/20">
                        Whiskered Wisdom
                    </Badge>
                </CardTitle>
            </CardHeader>
            <AnimatePresence>
                <CardContent>
                    <Suspense fallback={<TextSkeleton />}>
                        <FactClient factPromise={factPromise} />
                    </Suspense>
                </CardContent>
            </AnimatePresence>

            <CardFooter className="gap-3">
                <ReFetchButton
                    onClick={() => setFactPromise(getRandomCatFact())}

                >

                </ReFetchButton>

                <Button size="icon" className='ml-auto' variant="ghost">
                    <Share2 className="mr-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    </section>
}





function FactClient({ factPromise }: { factPromise: Promise<{ fact: string, length: number }> }) {
    const fact = use(factPromise)


    return (


        <motion.h2
            key={fact.fact}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-3xl">{fact.fact}</motion.h2>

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
            New Fact
        </Button>
    )
}




const TextSkeleton = () => (
    <div className="space-y-2">
        <Skeleton className="h-4 w-24  rounded"></Skeleton>
        <Skeleton className="h-4 w-full  rounded"></Skeleton>
        <Skeleton className="h-4 w-full  rounded"></Skeleton>
        <Skeleton className="h-4 w-3/4  rounded"></Skeleton>
    </div>
)