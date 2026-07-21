// src/queries/globalList.ts
import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { id } from "zod/v4/locales";

// 1. Define the strongly-typed schema based on The Cat API's breed endpoint
export interface CatBreed {
	id: string;
	name: string;
	temperament: string;
	origin: string;
	description: string;
	wikipedia_url?: string;
}

// 2. Create the server function to fetch data securely from the external Cat API
const fetchCatBreeds = createServerFn({ method: "GET" }).handler(async () => {
	const response = await fetch("https://api.thecatapi.com/v1/breeds");

	if (!response.ok) {
		throw new Error("Failed to fetch cat breeds from public API");
	}

	const data = (await response.json()) as CatBreed[];
	return data;
});

// 3. Export the query configuration object with infinite cache parameters
export const catBreedsOptions = queryOptions({
	queryKey: ["catBreedsList"],
	queryFn: () => fetchCatBreeds(),
	staleTime: Infinity, // The data never goes stale during the active browser session
	gcTime: Infinity, // Keeps the items inside memory until the browser tab closes
});

//fetch five breds with random images
const fetchFiveBredsRandomImages = createServerFn({ method: "GET" }).handler(
	async () => {
		const response = await fetch("https://api.thecatapi.com/v1/breeds?limit=5");
		const data = (await response.json()) as CatBreed[];
		return data;
	},
);

// 4. Export the query configuration object with infinite cache parameters
export const fiveBredsRandomImagesOptions = queryOptions({
	queryKey: ["fiveBredsRandomImagesList"],
	queryFn: () => fetchFiveBredsRandomImages(),
	staleTime: Infinity, // The data never goes stale during the active browser session
	gcTime: Infinity, // Keeps the items inside memory until the browser tab closes
});

//get image by id
const getImageById = createServerFn({ method: "GET" })
	.validator((id: string) => id)
	.handler(async ({ data }) => {
		const response = await fetch(
			`https://api.thecatapi.com/v1/images/${data}`,
			{
				headers: {
					"X-Api-Key": "d0385fe2-5116-4001-8923-5d57b507c5be",
				},
			},
		);
		const result = (await response.json()) as any;
		if (!result) {
			throw new Error("Image not found");
		}
		return result;
	});

// 4. Export the query configuration object with infinite cache parameters qury key is image id
export const getImageByIdOptions = (id: string) =>
	queryOptions({
		queryKey: ["imageById", id],
		queryFn: () => getImageById({ data: id }),
		staleTime: Infinity, // The data never goes stale during the active browser session
		gcTime: Infinity, // Keeps the items inside memory until the browser tab closes
	});

// fetch catbreed basedon id
export const getCatBreedById = createServerFn({ method: "GET" })
	.validator((id: string) => id)
	.handler(async ({ data }) => {
		try {
			const response = await fetch(
				`https://api.thecatapi.com/v1/breeds/${data}`,
				{
					headers: {
						"X-Api-Key": "d0385fe2-5116-4001-8923-5d57b507c5be",
					},
				},
			);
			const result = (await response.json()) as any;
			return result;
		} catch (error) {
			console.error("Error fetching cat breed by id:", error);
			throw error;
		}
	});

// 4. Export the query configuration object with infinite cache parameters qury key is cat breed id
export const getCatBreedByIdOptions = (id: string) =>
	queryOptions({
		queryKey: ["catBreedById", id],
		queryFn: () => getCatBreedById({ data: id }),
		staleTime: Infinity, // The data never goes stale during the active browser session
		gcTime: Infinity, // Keeps the items inside memory until the browser tab closes
	});
