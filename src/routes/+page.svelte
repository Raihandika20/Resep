<script>
	let { data } = $props();

	const tingkat = { Easy: 'Mudah', Medium: 'Sedang', Hard: 'Sulit' };

	const kategori = [
		{ label: 'Semua', nilai: null },
		{ label: 'Sarapan', nilai: 'Breakfast' },
		{ label: 'Makan siang', nilai: 'Lunch' },
		{ label: 'Makan malam', nilai: 'Dinner' },
		{ label: 'Pencuci mulut', nilai: 'Dessert' },
	];

	let aktif = $state(null);
	let kata = $state('');
	let kataCari = $state('');

	function cari(e) {
		e.preventDefault();
		hal = 1;
		kataCari = kata.trim().toLowerCase();
	}

	function hapusPencarian() {
		kata = '';
		kataCari = '';
		aktif = null;
		hal = 1;
	}

	let hal = $state(1);
	let urutan = $state('awal');
	const ukuran = 8;
	const durasi = (r) => r.prepTimeMinutes + r.cookTimeMinutes;
	function pilihResep(semua) {
		const hasil = semua.filter(
			(r) =>
				(aktif === null || r.mealType.includes(aktif)) && r.name.toLowerCase().includes(kataCari),
		);
		if (urutan === 'cepat') hasil.sort((a, b) => durasi(a) - durasi(b));
		if (urutan === 'rating') hasil.sort((a, b) => b.rating - a.rating);
		return hasil;
	}

	function nomorHalaman(aktif, total) {
		if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
		if (aktif <= 2) return [1, 2, 3, null, total];
		if (aktif >= total - 1) return [1, null, total - 2, total - 1, total];
		return [1, null, aktif, null, total];
	}

	let isi;
	function pindah(n) {
		hal = n;
		isi.scrollIntoView();
	}
</script>

<div class="halaman">
	<header class="kepala">
		<div class="logo"><span class="ikon"></span> Piringku</div>

		<div class="baris-judul">
			<h1>Mau masak <br class="mobile" />apa hari ini?</h1>
			<form class="cari" onsubmit={cari}>
				<svg
					class="mobile"
					width="20"
					height="20"
					viewBox="0 0 20 20"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"><circle cx="8" cy="8" r="6" /><path d="M12 12L18 18" /></svg
				>
				<input aria-label="Cari nama resep" bind:value={kata} placeholder="Cari nama resep" />
				<button type="submit">Cari</button>
			</form>
		</div>
	</header>

	<main class="isi" bind:this={isi}>
		<div class="filter">
			{#each kategori as k}
				<button
					class={['chip', { aktif: aktif === k.nilai }]}
					aria-pressed={aktif === k.nilai}
					onclick={() => {
						aktif = k.nilai;
						hal = 1;
					}}
				>
					{k.label}
				</button>
			{/each}
		</div>

		<label class="urut"
			>Urutkan
			<select bind:value={urutan} onchange={() => (hal = 1)}>
				<option value="awal">Urutan awal</option>
				<option value="cepat">Paling cepat</option>
				<option value="rating">Rating tertinggi</option>
			</select>
		</label>

		{#await data.recipes}
			<div class="grid">
				{#each { length: ukuran } as _, i (i)}
					<article class="kartu skeleton">
						<div class="foto berkilau"></div>
						<div class="garis berkilau"></div>
						<div class="garis pendek berkilau"></div>
						<div class="garis berkilau"></div>
					</article>
				{/each}
			</div>
		{:then semua}
			{const hasil = $derived(pilihResep(semua))}
			{const jumlah = $derived(Math.ceil(hasil.length / ukuran))}
			{const tampil = $derived(hasil.slice((hal - 1) * ukuran, hal * ukuran))}
			{#if hasil.length}
				<div class="grid">
					{#each tampil as resep (resep.id)}
						<a class="kartu" href="/resep/{resep.id}">
							<img class="foto" src={resep.image} alt="" />
							<h2 class="nama">{resep.name}</h2>

							<div class="baris">
								<span class="mobile">{durasi(resep)} menit</span>
								<span class="masakan">{resep.cuisine}</span>
								<span class="rating"><span class="bintang">★</span> {resep.rating.toFixed(1)}</span>
							</div>

							<hr />

							<div class="baris">
								<span class="waktu">{durasi(resep)} menit</span>
								<span class="lencana {resep.difficulty.toLowerCase()}"
									>{tingkat[resep.difficulty]}</span
								>
							</div>
						</a>
					{/each}
				</div>

				<div class="ringkasan">
					<span aria-live="polite">
						Menampilkan {(hal - 1) * ukuran + 1}&ndash;{Math.min(hal * ukuran, hasil.length)} dari {hasil.length} resep
					</span>
					{#if jumlah > 1}
						<nav class="paginasi" aria-label="Halaman resep">
							<button aria-label="Sebelumnya" disabled={hal === 1} onclick={() => pindah(hal - 1)}>
								<span>Sebelumnya</span><span class="mobile" aria-hidden="true">&lsaquo;</span>
							</button>
							{#each nomorHalaman(hal, jumlah) as nomor}
								{#if nomor === null}
									<span aria-hidden="true">&hellip;</span>
								{:else}
									<button
										aria-label="Halaman {nomor}"
										aria-current={nomor === hal ? 'page' : undefined}
										onclick={() => pindah(nomor)}
									>{nomor}</button>
								{/if}
							{/each}
							<button aria-label="Berikutnya" disabled={hal === jumlah} onclick={() => pindah(hal + 1)}>
								<span>Berikutnya</span><span class="mobile" aria-hidden="true">&rsaquo;</span>
							</button>
						</nav>
					{/if}
				</div>
			{:else}
				<div class="keadaan">
					<svg class="ilustrasi" viewBox="0 0 120 120" aria-hidden="true">
						<circle cx="60" cy="60" r="54" fill="white" stroke="#1f3fb3" stroke-width="5" />
						<circle cx="60" cy="60" r="36" fill="#dfe7f4" stroke="#c9d3e6" stroke-width="2" />
					</svg>

					{#if kataCari}
						<h2>Tidak ada resep “{kataCari}”</h2>
						<p>Coba nama lain, misalnya “chicken” atau “pasta”.</p>
					{:else}
						<h2>Tidak ada resep di kategori ini</h2>
						<p>Coba pilih kategori lain.</p>
					{/if}

					<button class="tombol-biru" onclick={hapusPencarian}>Hapus pencarian</button>
				</div>
			{/if}
		{:catch}
			<div class="keadaan">
				<svg class="ilustrasi" viewBox="0 0 120 120" aria-hidden="true">
					<circle cx="60" cy="60" r="54" fill="white" stroke="#1f3fb3" stroke-width="5" />
					<circle cx="60" cy="60" r="36" fill="#dfe7f4" stroke="#c9d3e6" stroke-width="2" />
					<polyline
						points="68,4 50,46 72,62 52,116"
						fill="none"
						stroke="#e6edf6"
						stroke-width="7"
						stroke-linejoin="round"
					/>
				</svg>
				<h2>Resep gagal dimuat</h2>
				<p>Periksa koneksi internet, lalu coba lagi.</p>
				<button class="tombol-biru" onclick={() => location.reload()}>Coba lagi</button>
			</div>
		{/await}
	</main>
</div>
