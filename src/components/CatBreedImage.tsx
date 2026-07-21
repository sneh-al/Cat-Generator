import { useQuery } from "@tanstack/react-query"
import { getImageByIdOptions } from "#/lib/catApi/queries"
import { Skeleton } from "./ui/skeleton"

// Define a strict type instead of 'any'
interface CatBreedImageProps {
    breed: {
        id: string
        name: string
        reference_image_id?: string
    }
}

const CatBreedImage = ({ breed }: CatBreedImageProps) => {
    // Disable query if reference_image_id is missing


    const { data: catImage, isPending, isError } = useQuery(
        {
            ...getImageByIdOptions(breed.reference_image_id ?? ""),
            enabled: !!breed.reference_image_id,
        }
    )

    const viewTransitionStyle = {
        viewTransitionName: breed.id,
        contain: "layout" as const
    }

    if (!breed.reference_image_id) {
        return <img src="/placholderImage.jpg" alt={breed.name} className="w-full  h-full object-cover content-visibility-auto" />
    }

    // 1. Loading State (API fetching)
    if (isPending) {
        return <Skeleton className="w-full h-full min-h-56" />
    }

    // 2. Error State (API failed or image failed to load)
    if (isError || !catImage?.url) {
        return (
            <img
                src="/placeholderImage.jpg"
                style={viewTransitionStyle}
                alt={breed.name}
                className="w-full h-full object-cover content-visibility-auto"
            />
        )
    }

    // 3. Success State
    return (
        <img
            src={catImage.url}
            style={viewTransitionStyle}
            width={catImage.width}
            height={catImage.height}
            alt={breed.name}
            className="w-full h-full object-cover content-visibility-auto"
            loading="lazy"
        />
    )
}

export default CatBreedImage
