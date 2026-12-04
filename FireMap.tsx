import React from 'react';
import {Easing, interpolate, interpolateColors, random, useCurrentFrame} from 'remotion';
import {MAP_H, MAP_W, PROVS} from './mapData';
import {clamp, sans} from './components';

export type Key = {f: number; cx: number; cy: number; s: number};
export const OV = {cx: MAP_W / 2, cy: MAP_H / 2};

export const SUM = ['DI. ACEH', 'SUMATERA UTARA', 'SUMATERA BARAT', 'RIAU', 'KEPULAUAN RIAU', 'JAMBI', 'BENGKULU', 'SUMATERA SELATAN', 'BANGKA BELITUNG', 'LAMPUNG'];
export const KAL = ['KALIMANTAN BARAT', 'KALIMANTAN TENGAH', 'KALIMANTAN SELATAN', 'KALIMANTAN TIMUR', 'KALIMANTAN UTARA'];
export const ISLANDS = [...SUM, ...KAL];
// Provinsi dengan hamparan gambut besar (perkiraan kasar untuk ilustrasi)
export const PEAT = ['RIAU', 'JAMBI', 'SUMATERA SELATAN', 'KALIMANTAN BARAT', 'KALIMANTAN TENGAH', 'KALIMANTAN SELATAN'];

export const centerOf = (name: string) => {
	const p = PROVS.find((x) => x.n === name);
	if (!p) return {cx: OV.cx, cy: OV.cy};
	return {cx: p.bx + p.bw / 2, cy: p.by + p.bh / 2};
};
export const at2 = (names: string[]) => {
	const cs = names.map(centerOf);
	return {cx: cs.reduce((a, c) => a + c.cx, 0) / cs.length, cy: cs.reduce((a, c) => a + c.cy, 0) / cs.length};
};
export const BIG = at2(ISLANDS);

export type Mode = 'dry' | 'fire' | 'peat' | 'rain';
const BASE = '#26364f';
const BROWN = '#8c6239';

export const FireMap: React.FC<{
	keys: Key[];
	yCenter?: number;
	mode?: Mode;
	hotspots?: number; // jumlah titik api (0 = tidak ada)
	hotspotKey?: string;
	opacity?: number;
}> = ({keys, yCenter = 900, mode = 'dry', hotspots = 0, hotspotKey = 'h', opacity = 1}) => {
	const frame = useCurrentFrame();
	const ks: Key[] = [];
	keys.forEach((k) => ks.push({...k, f: Math.max(k.f, ks.length ? ks[ks.length - 1].f + 1 : k.f)}));
	const ease = Easing.inOut(Easing.cubic);
	const fr = ks.map((k) => k.f);
	const cx = interpolate(frame, fr, ks.map((k) => k.cx), {...clamp, easing: ease});
	const cy = interpolate(frame, fr, ks.map((k) => k.cy), {...clamp, easing: ease});
	const s = interpolate(frame, fr, ks.map((k) => k.s), {...clamp, easing: ease});
	const heat = 0.5 + 0.5 * Math.sin(frame / 7);

	const fillOf = (name: string, i: number) => {
		if (!ISLANDS.includes(name)) return BASE;
		if (mode === 'dry') return BROWN;
		if (mode === 'fire') return interpolateColors(0.5 + 0.5 * Math.sin(frame / 9 + i), [0, 1], ['#7a2e1a', '#c9481d']);
		if (mode === 'peat') return PEAT.includes(name) ? '#2f9d8f' : '#6b5334';
		return '#2f8fd1';
	};

	const dots = hotspots > 0 ? Array.from({length: hotspots}) : [];
	const hostProvs = PROVS.filter((p) => ISLANDS.includes(p.n));
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: MAP_W, height: MAP_H, opacity, transformOrigin: '0 0', transform: `translate(${540 - cx * s}px, ${yCenter - cy * s}px) scale(${s})`}}>
			<svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`} style={{position: 'absolute', inset: 0}}>
				{PROVS.map((p, i) => (
					<path key={p.n} d={p.d} fill={fillOf(p.n, i)} stroke="#0e1a30" strokeWidth={1.6} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
				))}
			</svg>
			{dots.map((_, i) => {
				const r = (k: string) => random(`${hotspotKey}${k}${i}`);
				const p = hostProvs[Math.floor(r('p') * hostProvs.length)];
				const x = p.bx + p.bw * (0.2 + 0.6 * r('x'));
				const y = p.by + p.bh * (0.2 + 0.6 * r('y'));
				const sz = 14 + r('z') * 14;
				const fl = 0.55 + 0.45 * Math.sin(frame / (4 + r('f') * 5) + i);
				const appear = interpolate(frame, [i * 0.8, i * 0.8 + 12], [0, 1], clamp);
				return (
					<div key={i} style={{position: 'absolute', left: x - sz, top: y - sz, width: sz * 2, height: sz * 2, borderRadius: '50%', background: 'radial-gradient(circle, #fff1a8 0%, #ffb347 30%, rgba(255,90,30,0.5) 55%, transparent 72%)', opacity: fl * appear * (0.6 + 0.4 * heat)}} />
				);
			})}
		</div>
	);
};

export const Footnote: React.FC<{text: string; y?: number; opacity?: number}> = ({text, y = 1700, opacity = 1}) => (
	<div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', fontFamily: sans, fontWeight: 500, fontSize: 26, color: '#8fa3bf', opacity}}>{text}</div>
);

export const Card: React.FC<{x: number; y: number; w: number; scale?: number; opacity?: number; bg?: string; children: React.ReactNode}> = ({x, y, w, scale = 1, opacity = 1, bg = 'rgba(16,28,52,0.92)', children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, padding: '20px 24px', borderRadius: 28, background: bg, boxShadow: '0 16px 44px rgba(0,0,0,0.5)', border: '2px solid rgba(255,255,255,0.12)', transform: `scale(${scale})`, transformOrigin: '50% 100%', opacity, fontFamily: sans, color: '#fff'}}>{children}</div>
);

export const TopFade: React.FC = () => (
	<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 420, background: 'linear-gradient(rgba(8,14,28,0.85), transparent)'}} />
);

/** 3207459 -> "3.207.459" */
export const num = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const dec = (n: number, d = 1) => n.toFixed(d).replace('.', ',');
