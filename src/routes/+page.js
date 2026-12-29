export const ssr = false;

export function load({ fetch }) {
	const recipes = fetch('https://dummyjson.com/recipes?limit=0')
		.then((res) => {
			if (!res.ok) throw new Error('Gagal: ' + res.status);
			return res.json();
		})
		.then(async (data) => {
			if (!Array.isArray(data.recipes)) throw new Error('Data resep tidak valid');
			await new Promise((resolve) => setTimeout(resolve, 1000));
			return data.recipes;
		});

	return { recipes };
}
