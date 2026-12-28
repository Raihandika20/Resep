import { error } from '@sveltejs/kit';

export async function load({ fetch, params }) {
	if (!/^[1-9][0-9]*$/.test(params.id)) error(404, 'Resep tidak ditemukan');
	let res;
	try {
		res = await fetch('https://dummyjson.com/recipes/' + params.id);
	} catch {
		error(503, 'Tidak dapat terhubung ke layanan resep');
	}
	if (res.status === 404) error(404, 'Resep tidak ditemukan');
	if (!res.ok) error(502, 'Resep gagal dimuat');
	return { resep: await res.json() };
}
