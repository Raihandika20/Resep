<script>
	let { data } = $props();

	const tingkat = { Easy: 'Mudah', Medium: 'Sedang', Hard: 'Sulit' };

	let resep = $derived(data.resep);
	let centang = $state([]);
</script>

<div class="halaman">
	<header class="kepala ramping">
		<a class="logo" href="/"><span class="ikon"></span> Piringku</a>
		<a class="tombol-garis" href="/">‹ Semua resep</a>
	</header>

	<section class="hero">
		<img class="foto-besar" src={resep.image} alt={resep.name} />

		<div class="hero-info">
			<h1>{resep.name}</h1>

			<div class="tag-baris">
				<span
					><span class="bintang">★</span> <strong>{resep.rating.toFixed(1)}</strong> dari {resep.reviewCount}
					ulasan</span
				>
				<span class="lencana {resep.difficulty.toLowerCase()}">{tingkat[resep.difficulty]}</span>
				{#each resep.tags as t}
					<span class="tag">{t}</span>
				{/each}
			</div>

			<div class="statistik">
				<div class="stat"><strong>{resep.prepTimeMinutes} menit</strong><span>Persiapan</span></div>
				<div class="stat"><strong>{resep.cookTimeMinutes} menit</strong><span>Memasak</span></div>
				<div class="stat"><strong>{resep.servings} porsi</strong><span>Untuk</span></div>
				<div class="stat">
					<strong>{resep.caloriesPerServing} kkal</strong><span>Per porsi</span>
				</div>
			</div>
		</div>
	</section>

	<div class="dua-kolom">
		<section class="panel">
			<h2>Bahan</h2>
			<ul class="daftar-bahan">
				{#each resep.ingredients as bahan, i}
					<li>
						<label class={['bahan', { dicoret: centang[i] }]}>
							<input type="checkbox" bind:checked={centang[i]} />
							{bahan}
						</label>
					</li>
				{/each}
			</ul>
		</section>

		<section class="panel">
			<h2>Cara membuat</h2>
			<ol class="langkah">
				{#each resep.instructions as langkah, i}
					<li>
						<span class="nomor">{i + 1}</span>
						<span>{langkah}</span>
					</li>
				{/each}
			</ol>
		</section>
	</div>
</div>
