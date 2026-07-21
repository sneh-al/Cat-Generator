
import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { Sparkles } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Card, CardContent, CardHeader } from '#/components/ui/card'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '#/components/ui/carousel'
import { fiveBredsRandomImagesOptions, } from '#/lib/catApi/queries'
import CatBreedImage from '../CatBreedImage'
import { Button } from '../ui/button'
import { Skeleton } from '../ui/skeleton'

export function Breeds() {


    return (
        <section className="space-y-6">
            <Card className='border py-0! gap-0 bg-(--surface-container-lowest)/70 backdrop-blur overflow-hidden shadow-lg'>


                <CardHeader className='flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center bg-linear-to-r from-(--primary)/10 to-transparent p-6'>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-primary" />
                            <Badge variant="secondary" className="bg-(--primary)/10 text-primary border-primary/20">
                                Featured
                            </Badge>
                        </div>
                        <h2 className="display-title text-3xl font-bold ">
                            Popular Breeds
                        </h2>
                        <p className="">
                            Hand-picked feline favorites
                        </p>
                    </div>

                    <Button asChild variant="outline" size="lg" className="mt-auto   ">
                        <Link to="/breeds" search={{ view: "grid" }}>
                            View All Breeds
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent className='p-0 sm:p-0'>

                    <Car />

                </CardContent>
            </Card>

        </section>


    )
}


const Car = () => {
    const breeds = useQuery(fiveBredsRandomImagesOptions)
    return <div className="relative">
        <Carousel
            opts={{
                align: "start",
                loop: true,
            }}
            className="w-full"
        >
            <CarouselContent className=' gap-4'>
                {breeds.isLoading ?
                    Array.from({ length: 5 }).map((_, index) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                        <CarouselItem key={index} className="">
                            <Skeleton className="aspect-5/4 " />
                        </CarouselItem>
                    )) :
                    breeds.data?.map((breed: any) => (
                        <CarouselItem key={breed.id} className="">
                            <Link to={`/breeds/$breedId`} params={{ breedId: breed.id }} className="group block  ">
                                <div className="relative overflow-hidden  aspect-5/4">
                                    <CatBreedImage key={breed.id} breed={breed} />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute bottom-0 left-0 right-0 p-4 transform  transition-transform duration-300">
                                        <span className="text-xl font-semibold text-white drop-shadow-lg">{breed.name}</span>
                                    </div>
                                </div>
                            </Link>
                        </CarouselItem>
                    ))}

            </CarouselContent>
            <div className="flex justify-center gap-2">
                <CarouselPrevious variant="outline" className='rounded-full' />
                <CarouselNext variant="outline" className='rounded-full' />
            </div>
        </Carousel>
    </div >
}






