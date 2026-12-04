import type {Line} from './components';

export const FPS = 30;
export const TRANS = 15; // frame crossfade antar scene

// ============================================================
// TIMING DIUKUR dari audio narasi (public/vo/narasi.wav, 82.92 detik).
// start/end = detik di dalam audio. Kalau ada kalimat yang meleset, ubah angkanya di sini.
// ============================================================
type Sentence = {text: string; start: number; end: number};
type SceneDef = {name: string; start: number; sentences: Sentence[]};

export const AUDIO_END_SEC = 82.92;
export const VIDEO_END_SEC = 85.65; // akhir audio + tahan kartu penutup

export const SCENES: SceneDef[] = [
	{
		name: 'Hook',
		start: 0.0,
		sentences: [
			{text: "Kemarau panjang akibat El Nino bukan hal baru di Indonesia.", start: 0.16, end: 3.23},
		],
	},
	{
		name: 'Dua Kebakaran Besar',
		start: 3.38,
		sentences: [
			{text: "Pada 1997 dan 1998, El Nino memicu salah satu kebakaran hutan terburuk dalam sejarah modern kita: lebih dari sembilan juta hektare terbakar menurut sejumlah lembaga, dengan kerugian sekitar empat koma lima miliar dolar menurut Bank Dunia.", start: 3.81, end: 19.26},
			{text: "Pada 2015, El Nino kuat datang lagi: sekitar dua koma enam juta hektare terbakar, dan Bank Dunia memperkirakan kerugiannya dua ratus dua puluh satu triliun rupiah.", start: 20.23, end: 29.80},
		],
	},
	{
		name: 'Suhu Laut',
		start: 30.24,
		sentences: [
			{text: "Lalu 2026? Suhu laut di Pasifik sudah melewati dua derajat di atas normal sejak Juli, lebih cepat dari 1997 dan 2015 yang baru melewatinya pada September.", start: 30.74, end: 42.26},
		],
	},
	{
		name: 'Data 2026',
		start: 42.41,
		sentences: [
			{text: "Data resmi Si Pongi mencatat lebih dari dua ratus ribu hektare terbakar pada Januari sampai Juli, naik sekitar enam puluh sembilan persen dari tahun lalu, dan angkanya masih sementara.", start: 42.86, end: 52.92},
		],
	},
	{
		name: 'Gambut dan Hujan',
		start: 53.25,
		sentences: [
			{text: "Bedanya dengan 2015, kini ada Badan Restorasi Gambut yang dibentuk setelah kebakaran itu, tapi B N P B masih menangani seribu lebih titik panas per lima November.", start: 53.75, end: 63.14},
			{text: "Hujan mulai datang bertahap, tapi B N P B mengingatkan api masih bisa menyisakan asap di dalam tanah meski hujan sudah turun.", start: 64.22, end: 71.08},
		],
	},
	{
		name: 'Outro',
		start: 71.6,
		sentences: [
			{text: "Menurutmu, apa pelajaran terpenting dari kemarau-kemarau besar itu? Tulis di kolom komentar.", start: 72.10, end: 76.56},
			{text: "Dan kalau kamu suka info menarik seperti ini, ikuti Nusa Flix, supaya kamu tidak ketinggalan cerita berikutnya.", start: 77.02, end: 82.65},
		],
	},
];

const f = (s: number) => Math.round(s * FPS);

export type SceneInfo = {
	frames: number; // durasi nominal (tanpa overlap transisi)
	sent: {from: number; to: number}[]; // frame relatif awal scene
	lines: Line[];
};

export const sceneStart = (i: number) => f(SCENES[i].start);

export const sceneInfo = (i: number): SceneInfo => {
	const sc = SCENES[i];
	const begin = f(sc.start);
	const endSec = i < SCENES.length - 1 ? SCENES[i + 1].start : VIDEO_END_SEC;
	const sent = sc.sentences.map((s) => ({from: f(s.start) - begin, to: f(s.end) - begin}));
	return {
		frames: f(endSec) - begin,
		sent,
		lines: sc.sentences.map((s, k) => ({from: sent[k].from, to: sent[k].to + 10, text: s.text})),
	};
};

/** Semua kalimat dalam frame global (0 = awal video). */
export const SENT_ABS = SCENES.flatMap((sc) => sc.sentences.map((s) => ({from: f(s.start), to: f(s.end)})));

export const TOTAL_FRAMES = f(VIDEO_END_SEC);
