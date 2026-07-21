//get cat Facts add retrun type
export const getRandomCatFact = async () => {
	const res = await fetch("https://catfact.ninja/fact");
	if (!res.ok) {
		throw new Error("Failed to fetch cat fact");
	}
	const fact = await res.json();
	return fact;
};

// /get random cat iamge
export const getRandomCatImage = async () => {
	try {
		const res = await fetch("https://api.thecatapi.com/v1/images/search", {
			headers: {
				"X-Api-Key": "d0385fe2-5116-4001-8923-5d57b507c5be",
			},
		});
		if (!res.ok) {
			throw new Error("Failed to fetch cat image");
		}
		const image = await res.json();
		return image;
	} catch (error) {
		console.error(error);
		throw error;
	}
};

// get multiple cat images for infinite scroll
export const getCatImages = async (page: number = 0, limit: number = 10) => {
	try {
		const res = await fetch(
			`https://api.thecatapi.com/v1/images/search?limit=${limit}&page=${page}`,
			{
				headers: {
					"X-Api-Key": "d0385fe2-5116-4001-8923-5d57b507c5be",
				},
			},
		);
		if (!res.ok) {
			throw new Error("Failed to fetch cat images");
		}
		const images = await res.json();
		return images;
	} catch (error) {
		console.error(error);
		throw error;
	}
};
